import pool from "../db.js";

export const getNotes = async (req, res, next) => {
  try {
    const [rows] = await pool.query("SELECT * FROM notes WHERE user_id = ?", [
      req.user.id,
    ]);
    res.status(200).json({
      success: true,
      data: rows,
    });
  } catch (error) {
    next(error);
  }
};

export const getNotesById = async (req, res, next) => {
  const id = Number(req.params.id);
  try {
    const [rows] = await pool.query("SELECT * FROM notes WHERE id = ?", [id]);
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Note not found",
      });
    }
    res.status(200).json({
      success: true,
      data: rows[0],
    });
  } catch (error) {
    next(error);
  }
};

export const createNote = async (req, res, next) => {
  const { title, content } = req.body;

  try {
    if (!title || !content) {
      return res.status(400).json({
        success: false,
        message: "Title and content are required",
      });
    }
    const [result] = await pool.query(
      "INSERT INTO notes (title, content, user_id) VALUES (?, ?, ?)",
      [title, content, req.user.id],
    );

    res.status(201).json({
      success: true,
      message: "Note created successfully",
      data: {
        id: result.insertId,
        title,
        content,
        user_id: req.user.id,
      },
    });
  } catch (error) {
    next(error);
  }
};
export const updateNote = async (req, res, next) => {
  const id = req.params.id;
  const { title, content } = req.body;

  try {
    const [rows] = await pool.query("SELECT * FROM notes WHERE id = ?", [id]);
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Note not found",
      });
    }
    const [result] = await pool.query(
      "UPDATE notes SET title = ?, content = ? WHERE id = ? ",
      [title, content, id],
    );
    res.status(200).json({
      success: true,
      message: "Note successfully updated",
    });
  } catch (error) {
    next(error);
  }
};
export const deleteNote = async (req, res, next) => {
  const id = req.params.id;

  try {
    const [rows] = await pool.query("SELECT * FROM notes WHERE id = ?", [id]);
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Note not found",
      });
    }
    const [result] = await pool.query("DELETE FROM notes WHERE id = ?", [id]);
    res.status(200).json({
      success: true,
      message: "Note deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
