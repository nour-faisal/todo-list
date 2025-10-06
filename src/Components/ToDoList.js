import * as React from "react";
import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";

// Components
import ToDo from "./ToDo";

// Other
import { v4 as uuidv4 } from "uuid";
import { useState } from "react";
import { useContext, useEffect, useMemo } from "react";
import { TodosContext } from "../Context/todoContext";

// Dialog Imports

import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

export default function ToDoList() {
  const { todos, setToDos } = useContext(TodosContext);
  const [inputTitle, setInputTitle] = useState("");
  const [displayedTodoTypes, setDisplayedTodoTypes] = useState("all");
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const completedTodos = useMemo(() => {
    return todos.filter((t) => {
      console.log("return is complied");
      return t.isCompleted;
    });
  }, [todos]);

  const notCompletedTodos = useMemo(() => {
    return todos.filter((t) => {
      console.log("return is  not complied");
      return !t.isCompleted;
    });
  }, [todos]);

  let todosToBeRender = todos;

  if (displayedTodoTypes === "completed") {
    todosToBeRender = completedTodos;
  } else if (displayedTodoTypes === "non-completed") {
    todosToBeRender = notCompletedTodos;
  } else {
    todosToBeRender = todos;
  }

  const todoJsx = todosToBeRender.map((t) => {
    return <ToDo key={t.id} todo={t} />;
  });

  useEffect(() => {
    const storageTodos = JSON.parse(localStorage.getItem("todos")) ?? [];
    setToDos(storageTodos);
  }, []);

  function changeDisplayType(e) {
    setDisplayedTodoTypes(e.target.value);
  }
  function handelAddClick() {
    const newTodo = {
      id: uuidv4(),
      title: inputTitle,
      details: "",
      isCompleted: false,
    };
    setToDos([...todos, newTodo]);
    localStorage.setItem("todos", JSON.stringify([...todos, newTodo]));
    setInputTitle("");
  }

  // handeler Deleting

  function handelDeleteClick() {
    setShowDeleteDialog(true);
  }

  function handelCloseDelete() {
    if (showDeleteDialog) {
      setShowDeleteDialog(false);
    }
  }

  function handelDeleteConfirm() {
    const updateTodos = todos.filter((t) => {
      // if (t.id === todo.id) {
      //   return false;
      // } else {
      //   return true;
      // }

      return t.id !== todo.id;
    });
    setToDos(updateTodos);
    localStorage.setItem("todos", JSON.stringify(updateTodos));
  }

  return (
    <>
      {/* Delete Dialog */}
      <Dialog
        style={{ direction: "rtl" }}
        onClose={handelCloseDelete}
        open={showDeleteDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          {"هل أنت متأكد من رغبتك في حذف المهمه؟"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            لايمكنك تراجع عن الحذف بعد إتمامه
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handelCloseDelete}>إغلاق</Button>
          <Button autoFocus onClick={handelDeleteConfirm}>
            نعم , قم بالحذف
          </Button>
        </DialogActions>
      </Dialog>
      {/*== Delete Dialog ==*/}

      <Container maxWidth="sm">
        <Card
          sx={{ minWidth: 275, textAlign: "center", background: "#f8fbfcff" }}
        >
          <CardContent>
            <Typography
              variant="h5"
              component="div"
              style={{ margin: "20px 0", color: "#01579b" }}
            >
              <Divider>to-do List</Divider>
            </Typography>
            {/* Button Group */}
            <ToggleButtonGroup
              value={displayedTodoTypes}
              onChange={changeDisplayType}
              style={{ direction: "ltr" }}
              exclusive
              aria-label="text alignment"
            >
              <ToggleButton value={"non-completed"}>غير منجز</ToggleButton>
              <ToggleButton value={"completed"}>منجز</ToggleButton>
              <ToggleButton value={"all"}>الكل</ToggleButton>
            </ToggleButtonGroup>
            {/* ==== Button Group ==== */}

            {/* All To-do */}
            {todoJsx}
            {/* ==All To-do== */}

            {/* Input Add Button */}
            <Grid container spacing={2}>
              <Grid size={8}>
                <TextField
                  label="عنوان المهمه"
                  color="primary"
                  variant="outlined"
                  style={{ width: "100%" }}
                  value={inputTitle}
                  onChange={(e) => {
                    setInputTitle(e.target.value);
                  }}
                />
              </Grid>
              <Grid size={4}>
                <Button
                  variant="contained"
                  style={{ width: "100%", height: "100%" }}
                  onClick={() => {
                    handelAddClick();
                  }}
                  disabled={inputTitle.length == 0}
                >
                  إضافة
                </Button>
              </Grid>
            </Grid>
            {/* ==Input Add Button== */}
          </CardContent>
        </Card>
      </Container>
    </>
  );
}
