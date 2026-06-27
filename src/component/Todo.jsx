import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import './style.css';
// import Paper from '@mui/material/Paper';
import CheckIcon from '@mui/icons-material/Check';
import CreateRoundedIcon from '@mui/icons-material/CreateRounded';
import DeleteRoundedIcon from '@mui/icons-material/DeleteRounded';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import { useState } from 'react';
import { useContext } from 'react';
import { todocontext } from '../contexts/Todocontext';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';

export default function Todo({ todo })
// props:handle 
{
    const { todocon, settodocon } = useContext(todocontext);
    const [open, setOpen] = useState(false);
    // const [comstate, setcomstate] = useState(false);
    const [openupdate, setOpenupdate] = useState(false);
    const [update, setupdate] = useState({ title: todo.title, details: todo.details })

    function handlecomcheck() {
        const tftodos = todocon.map((t) => {
            if (t.id == todo.id) {
                t.completes = !t.completes
            }
            return t;
        });
        settodocon(tftodos);
        //         setTodos(tftodos);
        localStorage.setItem("todocon", JSON.stringify(tftodos));
    }


    // for modal

    // const [update, setupdate] = useState({ title: "", details: "" })
    // ✅ الصح: جعل القيم الابتدائية مطابقة لبيانات الـ todo الحالي

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };
    const handleCloseupdate = () => {
        setOpenupdate(false);
    };

    function hendledelete() {

        const afterdelete = todocon.filter((t) => {
            return t.id != todo.id;
        })
        settodocon(afterdelete)
        localStorage.setItem("todocon", JSON.stringify(afterdelete));
        handleClose();

    }


    function handleupdate() {
        const updatemap = todocon.map((e) => {
            if (e.id == todo.id) {
                return { ...e, title: update.title, details: update.details }
            }
            else {
                return e;
            }
        })
        settodocon(updatemap);
        localStorage.setItem("todocon", JSON.stringify(updatemap));
        setOpenupdate(false);
    }
    return (<>
        {/* modal dialog for update */}
        <Dialog open={openupdate} >
            <DialogTitle>Update</DialogTitle>
            <DialogContent>
                <DialogContentText>
                    please  inter update
                </DialogContentText>
                <form id="subscription-form">
                    <TextField
                        autoFocus
                        required
                        margin="dense"
                        id="name"
                        label="name todo"
                        type="text"
                        fullWidth
                        variant="standard"
                        value={update.title}
                        onChange={(e) => {
                            setupdate({ ...update, title: e.target.value })
                        }}
                    />
                    <TextField
                        autoFocus
                        required
                        margin="dense"
                        id="name"
                        label="details todo"
                        type="text"
                        fullWidth
                        variant="standard"
                        value={update.details}
                        onChange={(e) => {
                            setupdate({ ...update, details: e.target.value })
                        }}
                    />
                </form>
            </DialogContent>
            <DialogActions>
                <Button onClick={handleCloseupdate}>back</Button>
                <Button type="submit" onClick={handleupdate}>
                    update
                </Button>
            </DialogActions>
        </Dialog>


        {/*------ modal dialog for update---- */}



        {/* modal dialog for delete */}
        <Dialog
            maxWidth="sm"       // 💡 تحديد الحجم الأكبر من السمول (Medium)
            fullWidth={true}
            style={{ height: "300px", margin: "250px" }}
            open={open}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
            role="alertdialog"

        >
            <DialogTitle id="alert-dialog-title">
                are you sure for delete
            </DialogTitle>
            <DialogActions>
                <Button autoFocus onClick={hendledelete}>
                    I'am sure
                </Button>
                <Button onClick={handleClose}>Back</Button>
            </DialogActions>
        </Dialog>
        {/*  finish modal dialog for delete */}
        {/* first card */}
        <Card className="todo-card" sx={{
            minWidth: 275, textAlign: "center", margin: "20px"
        }}>
            {/*  change  div */}
            <div className='card todo-content'>
                <div className="leftcard">
                    <h2>{todo.title}</h2>
                    <h5>{todo.details}</h5>
                </div>
                {/*  */}
                <div className="actions">
                    {/* btn for complete */}
                    <IconButton
                        className={`todo-action-btn ${todo.completes ? 'complete-btn' : ''}`}
                        onClick={handlecomcheck}
                    >
                        <CheckIcon className="todo-action-icon" />
                    </IconButton>
                    {/* btn for delete */}
                    <IconButton className="todo-action-btn" onClick={() => { setOpen(true) }}>
                        <DeleteRoundedIcon className='todo-action-icon' />
                    </IconButton>
                    {/* btn for update */}
                    <IconButton className="todo-action-btn" onClick={() => { setOpenupdate(true) }}  >
                        <CreateRoundedIcon className='todo-action-icon' />
                    </IconButton>
                </div>
                {/*  */}
            </div>
        </Card>
        {/* finish card */}



    </>)
}