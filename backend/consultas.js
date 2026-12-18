const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 5432,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

const verificarConexion = async () => {
  const { rows } = await pool.query("SELECT NOW() AS ahora");
  return rows[0];
};

const obtenerUsuarioPorEmail = async (email) => {
  const { rows } = await pool.query("SELECT * FROM users WHERE email = $1", [
    email,
  ]);
  return rows[0];
};

const obtenerUsuarioPorId = async (id) => {
  const { rows } = await pool.query(
    `
      SELECT id, nombre, apellido, email, telefono, direccion, foto_perfil
      FROM users
      WHERE id = $1
    `,
    [id],
  );
  return rows[0];
};

const crearUsuario = async ({
  nombre,
  apellido,
  fecha_nacimiento,
  genero,
  email,
  password,
  foto_perfil,
}) => {
  const { rows } = await pool.query(
    `
      INSERT INTO users (nombre, apellido, fecha_nacimiento, genero, email, password, foto_perfil)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING id, nombre, apellido, email, foto_perfil
    `,
    [nombre, apellido, fecha_nacimiento, genero, email, password, foto_perfil],
  );
  return rows[0];
};

const actualizarPerfilUsuario = async (
  id,
  { nombre, apellido, telefono, direccion, foto_perfil },
) => {
  const { rows } = await pool.query(
    `
      UPDATE users
      SET nombre = $1, apellido = $2, telefono = $3, direccion = $4, foto_perfil = $5
      WHERE id = $6
      RETURNING id, nombre, apellido, email, telefono, direccion, foto_perfil
    `,
    [nombre, apellido, telefono, direccion, foto_perfil, id],
  );
  return rows[0];
};

const obtenerPosts = async ({ limit = 10, offset = 0 }) => {
  const countRes = await pool.query("SELECT COUNT(*)::int AS total FROM posts");
  const { rows } = await pool.query(
    `
      SELECT id, user_id, titulo, categoria, precio, estado, envio_gratis, img_url
      FROM posts
      ORDER BY id DESC
      LIMIT $1 OFFSET $2
    `,
    [limit, offset],
  );
  return { total: countRes.rows[0].total, posts: rows };
};

const obtenerPostPorId = async (id) => {
  const { rows } = await pool.query(
    `
      SELECT id, user_id, titulo, descripcion, categoria, precio, estado, stock, envio_gratis, img_url
      FROM posts
      WHERE id = $1
    `,
    [id],
  );
  return rows[0];
};

const crearPost = async ({
  user_id,
  titulo,
  categoria,
  precio,
  estado,
  descripcion,
  stock,
  envio_gratis,
  img_url,
}) => {
  const { rows } = await pool.query(
    `
      INSERT INTO posts (user_id, titulo, categoria, precio, estado, descripcion, stock, envio_gratis, img_url)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING id, user_id, titulo, categoria, precio, estado, descripcion, stock, envio_gratis, img_url
    `,
    [
      user_id,
      titulo,
      categoria,
      precio,
      estado,
      descripcion,
      stock,
      envio_gratis,
      img_url,
    ],
  );
  return rows[0];
};

const obtenerPostsDeUsuario = async (userId) => {
  const { rows } = await pool.query(
    `
      SELECT id, titulo, precio, stock, img_url
      FROM posts
      WHERE user_id = $1
      ORDER BY id DESC
    `,
    [userId],
  );
  return rows;
};

const obtenerFavoritosPorUsuario = async (userId) => {
  const { rows } = await pool.query(
    `
      SELECT f.id, f.user_id, f.post_id, p.titulo, p.precio, p.img_url
      FROM favorites f
      INNER JOIN posts p ON p.id = f.post_id
      WHERE f.user_id = $1
      ORDER BY f.id DESC
    `,
    [userId],
  );
  return rows;
};

const toggleFavorito = async (userId, postId) => {
  const existe = await pool.query(
    "SELECT id FROM favorites WHERE user_id = $1 AND post_id = $2",
    [userId, postId],
  );

  if (existe.rows.length > 0) {
    await pool.query("DELETE FROM favorites WHERE id = $1", [
      existe.rows[0].id,
    ]);
    return { isFavorite: false, post_id: Number(postId) };
  }

  await pool.query("INSERT INTO favorites (user_id, post_id) VALUES ($1, $2)", [
    userId,
    postId,
  ]);
  return { isFavorite: true, post_id: Number(postId) };
};

const crearOrden = async (buyerId, items) => {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    let total = 0;
    const itemsDetallados = [];

    for (const item of items) {
      const postRes = await client.query(
        "SELECT id, precio, stock FROM posts WHERE id = $1 FOR UPDATE",
        [item.post_id],
      );
      const post = postRes.rows[0];
      if (!post) throw new Error(`POST_NOT_FOUND:${item.post_id}`);
      if (post.stock < item.cantidad)
        throw new Error(`INSUFFICIENT_STOCK:${item.post_id}`);

      total += post.precio * item.cantidad;
      itemsDetallados.push({
        post_id: post.id,
        cantidad: item.cantidad,
        precio_unitario: post.precio,
      });

      await client.query("UPDATE posts SET stock = stock - $1 WHERE id = $2", [
        item.cantidad,
        post.id,
      ]);
    }

    const orderRes = await client.query(
      "INSERT INTO orders (buyer_id, total) VALUES ($1, $2) RETURNING id, buyer_id, total, fecha_compra",
      [buyerId, total],
    );
    const order = orderRes.rows[0];

    for (const detalle of itemsDetallados) {
      await client.query(
        "INSERT INTO orders_items (order_id, post_id, cantidad, precio_unitario) VALUES ($1, $2, $3, $4)",
        [order.id, detalle.post_id, detalle.cantidad, detalle.precio_unitario],
      );
    }

    await client.query("COMMIT");
    return { ...order, items: itemsDetallados };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

module.exports = {
  pool,
  verificarConexion,
  crearUsuario,
  obtenerUsuarioPorEmail,
  obtenerUsuarioPorId,
  actualizarPerfilUsuario,
  obtenerPosts,
  obtenerPostPorId,
  crearPost,
  obtenerPostsDeUsuario,
  obtenerFavoritosPorUsuario,
  toggleFavorito,
  crearOrden,
};
