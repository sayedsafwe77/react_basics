interface PostInterface{
    id: number;
    title: string;
    body: string;
    tags: string[];
}
interface PaginationProps{
    page: number;
    handler: (e: React.MouseEvent<HTMLButtonElement>) => void;
}
interface Todo{
    id: number;
    completed: boolean;
    todo: string;
    userId: number;
}
type ButtonProps = {text: string,handler: () => void};

export type {PostInterface,PaginationProps,ButtonProps,Todo};