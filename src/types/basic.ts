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
type ButtonProps = {text: string,handler: () => void};

export type {PostInterface,PaginationProps,ButtonProps};