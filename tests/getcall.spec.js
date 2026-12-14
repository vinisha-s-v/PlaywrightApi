import{test,expect} from '@playwright/test'
import { log } from 'console'

test('Test Get API',async function ({request}) {

   const resp= await request.get("https://jsonplaceholder.typicode.com/posts/1")


   //console.log(resp);
   //const respbody=await resp.body(); //it return the buffer data,its not recomanded we can use json insted of body
   const respjson=await resp.json();
  // console.log(respjson)

   const respHeder=resp.headers();
  // console.log(respHeder);

  const respStatus=resp.status();
  console.log(respStatus)

  const respStatusText=resp.statusText()
  console.log(respStatusText);

  const respHeaderasArray=resp.headersArray();
  //console.log(respHeaderasArray)
  expect(respStatus).toBe(200)
  expect(respStatusText).toBe("OK")
  expect(resp.ok()).toBeTruthy()
  expect(respjson).toHaveProperty("userId",1)
  expect(respjson).toHaveProperty("title","sunt aut facere repellat provident occaecati excepturi optio reprehenderit")
  expect(respjson.body).toContain("quia et suscipit")


}
)