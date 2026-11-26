import type {ButtonHTMLAttributes} from 'react';
export function AppButton({type='button',...props}:ButtonHTMLAttributes<HTMLButtonElement>){return <button type={type} {...props}/>}
