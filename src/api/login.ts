// Mocked auth API using local JSON; simulates latency and simple credential checks
import loginData from '../assets/data/mock.db.json';
import { getData, StorageKeys } from '../utils/storage';
interface LoginResponse {
    success: boolean;
    data?: UserModal;
    message?: string;
}
export const login = async (email: string, password: string): Promise<LoginResponse> => {
    // Validates email/password against local JSON; simulates network delay
    console.log(email, "Email>>>>>>>>>>>>>");

    await new Promise<void>(res => setTimeout(() => res(), 1000));
    const user = loginData.users.find(
        u => u.email === email
    );
    if (user) {
        if (user?.password === password) {
            const userModel: UserModal = {
                name: user.name,
                password: user.password,
                email: user.email,
                token: user.token, image: user.image
            };
            return { success: true, data: userModel, message: "Login Success" };
        } else {
            return { success: false, message: 'Invalid Credentials' };
        }
    } else {
        return { success: false, message: 'User Not Found' };
    }
}

export const getUserApi = async (): Promise<UserModal | null> => {
    // Reads the stored user JSON and returns parsed user or null
    const user = await getData(StorageKeys.user);
    if (user) {
        const decodedUser = JSON.parse(user) as UserModal;
        return decodedUser;
    } else {
        return null;
    }
}