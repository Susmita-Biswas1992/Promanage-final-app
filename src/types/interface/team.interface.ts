export interface AuthUser{
    $id:string;
    name:string;
    email:string;
    role:string;
    teamID:string;
    dateOfBirth?:string;
    photo?:string;
}