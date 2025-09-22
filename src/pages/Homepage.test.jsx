import { MemoryRouter } from 'react-router-dom';
import Homepage from './Homepage'
import {render, screen} from '@testing-library/react'
import TodoList from './TodoList';
import userEvent from '@testing-library/user-event';


describe(
    'for Homepage',
    ()=>{
       beforeEach(()=>{
            render(
                <MemoryRouter initialEntries={['/']}>
                    <TodoList />
                </MemoryRouter>); 
       });
       afterEach(()=>{
            window.localStorage.clear();
       });
       test(
            'renders the title',  
            ()=>{
                
                const title = screen.getByRole("heading", {name: "To do List" })
                expect(title).toBeInTheDocument();
            }
        );


        test(
            'renders the input',  
            ()=>{
                const input = screen.getByRole("textbox", {name: "Enter Task" })
                expect(input).toBeInTheDocument(); 
            }
        );

        test(
            'allows us to add a todo item',  
            async()=>{
                const input = screen.getByRole("textbox", {name: "Enter Task" });
                const user = userEvent.setup();
                await user.type(input,"buy chocolate");
                await user.type(input,"{Enter}");
                const todoItem = screen.getByRole("paragraph",{text:"buy chocolate"});
                expect(todoItem).toBeInTheDocument(); 
            }
        );

    }
);