import {test} from '@playwright/test';
import {General} from '../lib/General'
test('@Regression_TC002_Add_Employee',async({page})=>{
    let gen=new General(page);
    await gen.openApplication();
    await gen.waitStmt();
    await gen.login();
    await gen.waitStmt();
    await gen.addEmployee();
    await gen.waitStmt();
    await gen.logout();
    await gen.waitStmt();
});