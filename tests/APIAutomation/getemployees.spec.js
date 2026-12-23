import { test, expect } from '@playwright/test';

test("Verify Get Employees API", async ({ request }) => {

    const url = "https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/pim/employees?limit=50&offset=0&model=detailed&includeEmployees=onlyCurrent&sortField=employee.firstName&sortOrder=ASC"
    const getemployees = await request.get(url, {
        headers: {
            cookie: process.env.COOKIEVALUE,
        }
    })

    console.log(await getemployees.json())
})

test("Verify Create Employees API", async ({ request }) => {

    const url = "/web/index.php/api/v2/pim/employees"

    const createemployees = await request.post(url, {
        headers: {
            cookie: process.env.COOKIEVALUE,
            origin: "https://opensource-demo.orangehrmlive.com",
            referer: "https://opensource-demo.orangehrmlive.com/web/index.php/pim/addEmployees"

        },
        data: {
            
    "firstName": "Payelina",
    "middleName": "s",
    "lastName": "Rao",
    "empPicture": null,
    "employeeId": "2724"

        }
    })

console.log(await createemployees.json())

})
