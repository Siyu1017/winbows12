import express from 'express';
import { fileURLToPath } from 'url';
import path from 'path';

const root = fileURLToPath(new URL('.', import.meta.url));
const app = express();

app.use(express.static(path.join(root, '/public')));
app.use((req, res, next) => {
    res.status(404).sendFile('/public/404.html', { root });
})

app.listen(3000, function () {
    console.log("Server is running...");
})