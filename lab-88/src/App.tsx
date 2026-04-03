import { Route, Routes } from "react-router-dom";
import AppToolbar from "./components/UI/AppToolbar/AppToolbar.tsx";
import Register from "./features/users/Register.tsx";
import Login from "./features/users/Login.tsx";
import ProtectedRouter from './components/UI/ProtectedRouter/ProtectedRouter.tsx';
import { useAppSelector } from "./app/hooks.ts";
import { selectUser } from "./features/users/usersSelectors.ts";
import AllPosts from "./features/posts/AllPosts.tsx";
import NewPost from "./features/posts/NewPost.tsx";
import FullPost from "./features/posts/FullPost.tsx";
import { Container } from "@mui/material";

const App = () => {
    const user = useAppSelector(selectUser);

    return (
        <>
            <header>
                <AppToolbar />
            </header>
            <Container maxWidth="xl" component="main">
                <Routes>
                    <Route path="/" element={<AllPosts />} />
                    <Route path="/posts/:id" element={<FullPost />} />

                    <Route path="/register" element={<Register />} />
                    <Route path="/login" element={<Login />} />

                    <Route
                        path="/new-post"
                        element={
                            <ProtectedRouter isAllowed={!!user}>
                                <NewPost />
                            </ProtectedRouter>
                        }
                    />

                    <Route path="*" element={<h1>Not Found</h1>} />
                </Routes>
            </Container>
        </>
    );
};

export default App;