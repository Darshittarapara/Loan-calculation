export interface FormTypes {
    tenure: string; // In Years
    rate: string;
    amount:string
}
export const defaultValues:FormTypes = {
    rate: '7.92',
    amount: "20000",
    tenure: '1'
}

export type Props = {
    onSubmit: (data:FormTypes) => void
    onReset?: () => void
}