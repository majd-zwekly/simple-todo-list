import './style.css'
import * as React from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import ButtonGroup from '@mui/material/ButtonGroup';
import Todo from './Todo'
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import { alignItems, margin, padding } from '@mui/system';
import { todocontext } from '../contexts/Todocontext';
import { useContext } from 'react';
import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import ToggleButton from '@mui/material/ToggleButton';
import { useEffect } from 'react';

export default function ToDoList() {
    // state and context for the todo list
    const { todocon, settodocon } = useContext(todocontext);
    const [titleinp, setttitleinp] = useState("");
    const [displaytodo, setdisplaytodo] = useState("all");
    const [isAdding, setIsAdding] = useState(false);
    // function to filter the todo list based on the selected filter
    const completedtodo = todocon.filter((t) => {
        return t.completes;
    })
    const notcompletedtodo = todocon.filter((t) => {
        return !t.completes;
    })
    let todotorender = todocon
    if (displaytodo == "complete") { todotorender = completedtodo }
    if (displaytodo == "nocomplete") { todotorender = notcompletedtodo }


    function handleclass(e) {
        setdisplaytodo(e.target.value);
    }
    useEffect(() => {
        const localtodo = localStorage.getItem("todocon");
        if (localtodo) {
            settodocon(JSON.parse(localtodo));
        }
    }, []);

    const todomap = todotorender.map((t) => {
        return <Todo key={t.id} todo={t} />
    })
    function hahndleaddclick() {
        if (titleinp.trim() === "") {
            alert("please enter a title for the todo");
            return;
        }
        setIsAdding(true);

        setTimeout(() => {
            const newtodo = {
                id: uuidv4(),
                title: titleinp,
                details: "",
                completes: false
            };
            const updatetodocon = [...todocon, newtodo];
            settodocon(updatetodocon)
            localStorage.setItem("todocon", JSON.stringify(updatetodocon))
            setttitleinp("");

            setIsAdding(false);

        }, 3000);
    }

    return (
        <>
            <Container maxWidth="sm"
                style={{ marginTop: "40px", marginBottom: "40px", paddingBottom: "15px" }}
            >
                <Box className="todo-container" >

                    <Card sx={{
                        minWidth: 275, textAlign: "center", marginTop: "20px", borderRadius: "28px",
                    }}>
                        <h1>to do list </h1>
                    </Card>

                    {/* for loading message */}
                    <div style={{ height: '30px', marginTop: '15px', textAlign: 'center' }}>
                        {isAdding && (
                            <span style={{ color: 'white', fontWeight: 'bold', fontSize: '18px' }}>
                                جاري إضافة المهمة , الرجاء الانتظار لحظة
                            </span>
                        )}
                    </div>

                    <ToggleButtonGroup style={{ display: 'flex', justifyContent: 'center', marginTop: "15px" }}
                        value={displaytodo}
                        onChange={handleclass}
                        exclusive
                    >
                        <ToggleButton value={"all"} className='groubbtn'>all</ToggleButton>
                        <ToggleButton value={"complete"} className='groubbtn'>Completed</ToggleButton>
                        <ToggleButton value={"nocomplete"} className='groubbtn'>InCompleted</ToggleButton>
                    </ToggleButtonGroup>

                    {todotorender.length === 0 ? (
                        <h1 style={{ textAlign: "center", marginTop: "20px", color: "white" }}>No tasks found</h1>
                    ) : (
                        todomap
                    )}

                    {/* add card */}
                    <Grid container spacing={2} style={{ margin: "25px", marginBottom: "15px", padding: "40px", alignItems: "center" }}>
                        <Grid size={4}>
                        {/*  off btn for loading */}
                            <Button
                                fullWidth
                                variant="contained"
                                className="add-btn"
                                onClick={hahndleaddclick}
                                disabled={isAdding}
                            >
                                Add
                            </Button>
                        </Grid>
                        <Grid size={8}>

                            <input
                                autoFocus
                                className="inpadd"
                                value={titleinp}
                                onChange={(e) => { setttitleinp(e.target.value) }}
                                placeholder="Add todo"
                                disabled={isAdding}
                            />
                        </Grid>
                    </Grid>

                    {/*  end add card */}

                </Box>
            </Container>
        </>
    );
}
