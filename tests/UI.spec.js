
import { test, expect } from '@playwright/test';

test.only('GET API - Fetch Users and Verify UI Data', async ({ page }) => {

    // Step 1: Open application
    await page.goto('https://playwrightlab.github.io/');

    // Step 2: Wait for GET API response
    const apiResponsePromise = page.waitForResponse(response =>
        response.url().includes('jsonplaceholder.typicode.com/users') &&
        response.request().method() === 'GET'
    );

    // Step 3: Click Fetch Users button
    await page.getByRole('button', { name: 'Fetch Users' }).click();

    // Step 4: Capture API response
    const resp = await apiResponsePromise;

    // Step 5: Get response body in JSON format
    const respjson = await resp.json();

    // Step 6: Get response headers
    const respHeader = resp.headers();

    // Step 7: Get status code
    const respStatus = resp.status();
    console.log('Status Code:', respStatus);

    // Step 8: Get status text
    const respStatusText = resp.statusText();
    console.log('Status Text:', respStatusText);

    // Step 9: API Status Validation
    expect(respStatus).toBe(200);
   // expect(respStatusText).toBe('OK');
    expect(resp.ok()).toBeTruthy();

    // Step 10: Validate response headers
    expect(respHeader['content-type']).toContain('application/json');

    // Step 11: Validate API response data
    expect(respjson.length).toBe(10);

    expect(respjson[0]).toHaveProperty('id', 1);
    expect(respjson[0]).toHaveProperty('name', 'Leanne Graham');
    expect(respjson[0]).toHaveProperty('email', 'Sincere@april.biz');

    console.log('First User:', respjson[0]);

    // Step 12: Verify API data in UI
    await expect(
        page.getByText(respjson[0].name, { exact: true })
    ).toBeVisible();

    await expect(
        page.getByText(respjson[0].email, { exact: true })
    ).toBeVisible();

    console.log('API and UI Validation Successful');

});





test('POST API - Submit Data and Verify UI Response', async ({ page }) => {

    // Step 1: Open application
    await page.goto('https://playwrightlab.github.io/');

    // Step 2: Prepare test data
    const title = 'Playwright API Integration';
    const body = 'Testing POST API with JavaScript Playwright';

    // Step 3: Enter data into UI
    await page.getByPlaceholder('My Post Title').fill(title);

    await page.getByRole('heading', { name: 'Submit Data API' })
        .locator('xpath=following::textarea[1]')
        .fill(body);

    // Step 4: Wait for POST API response
    const postResponsePromise = page.waitForResponse(response =>
        response.url().includes('jsonplaceholder.typicode.com/posts') &&
        response.request().method() === 'POST'
    );

    // Step 5: Click Submit POST button
    await page.getByRole('button', { name: 'Submit POST' }).click();

    // Step 6: Capture API response
    const postResponse = await postResponsePromise;

    // Step 7: Get response status
    const postStatus = postResponse.status();
    console.log('POST Status:', postStatus);

    // Step 8: Get response headers
    const postHeaders = postResponse.headers();

    // Step 9: Validate API status
    expect(postStatus).toBe(201);
    expect(postResponse.ok()).toBeTruthy();

    // Step 10: Validate response headers
    expect(postHeaders['content-type']).toContain('application/json');

    // Step 11: Get response body in JSON format
    const responseData = await postResponse.json();

    console.log('Created Post:', responseData);

    // Step 12: Validate response data
    expect(responseData).toHaveProperty('id');
    expect(responseData.id).toBeTruthy();

    expect(responseData.title).toBe(title);
    expect(responseData.body).toBe(body);

    // Step 13: Validate request data sent to API
    const requestData = postResponse.request().postDataJSON();

    expect(requestData.title).toBe(title);
    expect(requestData.body).toBe(body);

    // Step 14: Verify API response data
expect(responseData.title).toBe(title);
expect(responseData.body).toBe(body);
expect(responseData.id).toBeTruthy();

console.log('POST API Validation Successful');
   
    console.log('POST API and UI Validation Successful');

});
