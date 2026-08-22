const pool = require("../db/db");

async function getTasks(uid) {
  const r = await pool.query(
    "SELECT id,user_id,name,description,deadline,deadline_time,priority,status,completed,created_at FROM tasks WHERE user_id=$1 ORDER BY created_at DESC",
    [uid],
  );
  return r.rows;
}

async function getTaskById(uid, id) {
  const r = await pool.query(
    "SELECT id,user_id,name,description,deadline,deadline_time,priority,status,completed,created_at FROM tasks WHERE id=$1 AND user_id=$2",
    [id, uid],
  );
  return r.rows[0] || null;
}

async function createTask(uid, t) {
  function formatTime(time) {
    const [hours, minutes] = time.split(":");

    const date = new Date();
    date.setHours(Number(hours), Number(minutes), 0, 0);

    return date.toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  }

  const newTask = {
    id: t.taskId,
    userId: uid,
    name: t.name,
    description: t.description || t.name,
    deadline: t.deadline || new Date().toLocaleDateString(),
    deadlineTime: t.deadline_time ? formatTime(t.deadline_time) : "11:59 PM",
    priority: t.priority || "Low",
    status: t.status || "In Progress",
    completed: false,
  };
  // console.log(t, newTask);

  // const {
  //   name,
  //   description = "",
  //   deadline = null,
  //   deadlineTime = "11:59 PM",
  //   priority = "Low",
  //   status = "In Progress",
  //   completed = false,
  // } = t;
  const r = await pool.query(
    "INSERT INTO tasks (user_id,name,description,deadline,deadline_time,priority,status,completed) VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING id,user_id,name,description,deadline,deadline_time,priority,status,completed,created_at",
    [
      uid,
      t.name,
      newTask.description,
      newTask.deadline,
      newTask.deadlineTime,
      newTask.priority,
      newTask.status,
      newTask.completed,
    ],
  );
  return r.rows[0];
}

async function updateTask(uid, id, updates) {
  const task = await getTaskById(uid, id);

  if (!task) {
    return null;
  }
  // console.log(updates, task);

  // Only allow known task fields to be updated.
  const allowedFields = [
    // "name",
    // "description",
    // "deadline",
    // "deadlineTime",
    // "priority",
    "status",
    "completed",
  ];

  for (const field of allowedFields) {
    if (Object.prototype.hasOwnProperty.call(updates, field)) {
      task[field] = updates[field];
    }
  }
  // console.log(task.deadline_time);

  const r = await pool.query(
    "UPDATE tasks SET name=$1,description=$2,deadline=$3,deadline_time=$4,priority=$5,status=$6,completed=$7 WHERE id=$8 AND user_id=$9 RETURNING id,user_id,name,description,deadline,deadline_time,priority,status,completed,created_at",
    [
      task.name,
      task.description,
      task.deadline,
      task.deadline_time,
      task.priority,
      task.status,
      task.completed,
      id,
      uid,
    ],
  );

  return r.rows[0] || null;
}

async function deleteTask(uid, id) {
  const r = await pool.query(
    "DELETE FROM tasks WHERE id=$1 AND user_id=$2 RETURNING id",
    [id, uid],
  );
  return r.rows.length > 0;
}

module.exports = { getTasks, getTaskById, createTask, updateTask, deleteTask };
