
import { APIRequestContext, APIResponse } from "@playwright/test";

// URL de base
const API_BASE_URL = "https://automationexercise.com/api";

export class CompteAPI {

    private readonly request: APIRequestContext;

    constructor(request: APIRequestContext) {
        this.request = request;
    }

    async createAccount(data: {
        name: string;
        email: string;
        password: string;
        title: string;
        birth_date: string;
        birth_month: string;
        birth_year: string;
        firstname: string;
        lastname: string;
        company: string;
        address1: string;
        country: string;
        zipcode: string;
        state: string;
        city: string;
        mobile_number: string;
    }): Promise<APIResponse> {

        return await this.request.post(`${API_BASE_URL}/createAccount`, { form: data });
    }


    //read : get
    async getUserByEmail(email: string, password: string): Promise<APIResponse> {
        return await this.request.get(`${API_BASE_URL}/getUserDetailByEmail`, {
            params: {
                email, password

            }
        });



    }

    //Update : PUT

    async updateAccount(data:{name: string;
        email: string;
        password: string;
        title: string;
        birth_date: string;
        birth_month: string;
        birth_year: string;
        firstname: string;
        lastname: string;
        company: string;
        address1: string;
        country: string;
        zipcode: string;
        state: string;
        city: string;
        mobile_number: string;
    }): Promise<APIResponse> {


        return await this.request.post(`${API_BASE_URL}/updateAccount`, { form: data });
    } 


async deleteAccount(
    email: string,
    password: string
): Promise<APIResponse> {

    return await this.request.delete( `${API_BASE_URL}/deleteAccount`,
        {
            form: {
                email,
                password
            }
        }
    );
}

    //parse 
   async parseResponse(response: APIResponse): Promise<{
    codeResponse: number;
    messageResponse: string;
    userResponse: Record<string, unknown>;
}> {
    const BODY = await response.json();

    return {
        codeResponse: BODY.responseCode ?? response.status(),
        messageResponse: BODY.message ?? "",
        userResponse: BODY.user ?? {}
    };
}
}