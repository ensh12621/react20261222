import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

export default function App() {

    return (
        <>
            <h1>test</h1>
            <hr />

            <Stack spacing={2} direction="row">
                <Button variant="text">Text</Button>
                <Button variant="contained" color="success">Contained</Button>
                <Button variant="outlined">Outlined</Button>
            </Stack>
        </>
    );
}