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

// import Button from '@mui/material/Button';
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


    const { todocon, settodocon } = useContext(todocontext);
    const [titleinp, setttitleinp] = useState("");
    const [displaytodo, setdisplaytodo] = useState("all");
    const completedtodo = todocon.filter((t) => {
        return t.completes;
    })
    const notcompletedtodo = todocon.filter((t) => {
        return !t.completes;
    })
    let todotorender = todocon
    if (displaytodo == "complete") { todotorender = completedtodo } else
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
        const newtodo = {
            id: uuidv4(),
            title: titleinp,
            details: "",
            completes: false
        };
        if (newtodo.title == "") {
        } else {
        const updatetodocon = [...todocon, newtodo];
        settodocon(updatetodocon)
        localStorage.setItem("todocon", JSON.stringify(updatetodocon))
        setttitleinp("");
        }
    }
    return (
        <>
            <Container maxWidth="sm"
                style={{ marginTop: "40px", marginBottom: "40px", paddingBottom: "15px" }}
            // sx={{mt:5}}
            >
                <Box className="todo-container" >
                    <Card sx={{
                        minWidth: 275, textAlign: "center",marginTop: "20px",borderRadius: "28px",}}>
                        <h1>to do list </h1>
                    </Card>


                    <ToggleButtonGroup style={{ display: 'flex', justifyContent: 'center', marginTop: "15px" }}
                        value={displaytodo}
                        onChange={handleclass}
                        exclusive
                    >
                        <ToggleButton value={"all"} className='groubbtn'>all</ToggleButton>
                        <ToggleButton value={"complete"} className='groubbtn'>Completed</ToggleButton>
                        <ToggleButton value={"nocomplete"} className='groubbtn'>InCompleted</ToggleButton>
                    </ToggleButtonGroup>

                    {todomap}
                    {/* add card */}
                    <Grid container spacing={2} style={{ margin: "25px", marginButtom: "15px", padding: "40px", alignItems: "center" }}>
                        <Grid size={4}>
                            <Button fullWidth variant="contained" className="add-btn" onClick={hahndleaddclick}> Add</Button>
                        </Grid>
                        <Grid size={8}>
    

                            <input  className="inpadd" value={titleinp} onChange={(e) => { setttitleinp(e.target.value) }} placeholder="Add todo" />

                        </Grid>
                    </Grid>

                    {/*  end add card */}

                </Box>
            </Container>

        </>
    );
}

