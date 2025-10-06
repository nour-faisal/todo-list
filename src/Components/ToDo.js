import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import { useContext, useState } from "react";
import { TodosContext } from "../Context/todoContext";

// ICons
import CheckIcon from "@mui/icons-material/Check";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

// Dialog Imports

import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import TextField from "@mui/material/TextField";

export default function ToDo({ todo }) {
  const { todos, setToDos } = useContext(TodosContext);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showUpdateDialog, setShowUpdateDialog] = useState(false);
  const [updateTodo, setUpdateTodo] = useState({
    title: todo.title,
    details: todo.details,
  });

  // Events Handlers
  function handelCheckClick() {
    const updateTodos = todos.map((t) => {
      if (t.id === todo.id) {
        t.isCompleted = !t.isCompleted;
      }
      return t;
    });
    setToDos(updateTodos);
    localStorage.setItem("todos", JSON.stringify(updateTodos));
  }

  function handelDeleteClick() {
    setShowDeleteDialog(true);
  }

  function handelUpdateClick() {
    setShowUpdateDialog(true);
  }
  function handelCloseUpdate() {
    if (showUpdateDialog) {
      setShowUpdateDialog(false);
    }
  }

  function handelUpdateConfirm() {
    const updatedTodos = todos.map((t) => {
      if (t.id === todo.id) {
        return { ...t, title: updateTodo.title, details: updateTodo.details };
      } else {
        return t;
      }
    });
    setToDos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    setShowUpdateDialog(false);
  }

  // ===== Events Handlers===
  return (
    <>
      {/* UPDATE Dialog */}
      <Dialog
        style={{ direction: "rtl" }}
        onClose={handelCloseUpdate}
        open={showUpdateDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">{"تعديل مهمة"}</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            required
            margin="dense"
            id="title"
            name="title"
            label="عنوان المهمه"
            type="text"
            fullWidth
            variant="standard"
            value={updateTodo.title}
            onChange={(e) => {
              setUpdateTodo({ ...updateTodo, title: e.target.value });
            }}
          />
          <TextField
            autoFocus
            required
            margin="dense"
            id="details"
            name="details"
            label="التفاصيل"
            type="text"
            fullWidth
            variant="standard"
            value={updateTodo.details}
            onChange={(e) => {
              setUpdateTodo({ ...updateTodo, details: e.target.value });
            }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handelCloseUpdate}>إغلاق</Button>
          <Button autoFocus onClick={handelUpdateConfirm}>
            تعديل
          </Button>
        </DialogActions>
      </Dialog>
      {/*=== UPDATE Dialog ===*/}
      <Card
        className="Todo-card"
        sx={{
          minWidth: 275,
          margin: "20px 5px",
          background: "#e1e0e549",
          color: "#1d1155ff",
          borderRadius: "0%",
        }}
      >
        <CardContent>
          <Grid container spacing={2}>
            <Grid size={8} sx={{ textAlign: "right" }}>
              <Typography
                variant="h5"
                sx={{ fontWeight: "bolder" }}
                style={{
                  textDecoration: todo.isCompleted ? "line-through" : "none",
                }}
              >
                {todo.title}
              </Typography>
              <Typography variant="h6" sx={{ marginTop: "10px" }}>
                {todo.details}
              </Typography>
            </Grid>
            <Grid
              size={4}
              sx={{
                display: "flex",
                justifyContent: "space-around",
                alignItems: "center",
              }}
            >
              {/* Check Button */}
              <IconButton
                className="iconBut"
                style={{
                  color: todo.isCompleted ? "white" : "#00c853",
                  background: todo.isCompleted ? "#00c853" : "white",
                  border: "3px solid #00c853",
                }}
                onClick={() => {
                  handelCheckClick();
                }}
              >
                <CheckIcon />
              </IconButton>
              {/*=== Check Button ===*/}

              {/* UPDATE Button */}
              <IconButton
                className="iconBut"
                style={{
                  color: "#20319eff",
                  background: "white",
                  border: "3px solid #20319eff",
                }}
                onClick={handelUpdateClick}
              >
                <EditIcon sx={{ padding: "10px" }} />
              </IconButton>

              {/*=== UPDATE Button ===*/}

              {/* Delete Button */}
              <IconButton
                className="iconBut"
                style={{
                  color: "red",
                  background: "white",
                  border: "3px solid red",
                }}
                onClick={handelDeleteClick}
              >
                <DeleteIcon />
              </IconButton>
              {/*=== Delete Button ===*/}
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}
