//To provide actual automation scripts for the testcase TC001
import {test} from '@playwright/test';
import {General} from '../lib/General';
test('TC001_Login_Logout',async({page})=>{
    const gen =new General(page);
    await gen.openApplication();
    await gen.login();
    await gen.logout();
    console.log("***********************");

});
