import { Client, Account, TablesDB, Storage } from 'appwrite';

const client = new Client()
    .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT!)
    .setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID!);            

export const account = new Account(client); //for authentication
export const tableDB = new TablesDB(client); //for database (means data store)
export const storage = new Storage(client); //for file store (ex- image, docs, pdf)
