import { authFormSchema } from "@/lib/utils"
import { Control, Controller, FieldPath } from "react-hook-form"
import {z} from "zod"
import { Field, FieldError, FieldGroup, FieldLabel } from "./ui/field"
import { Input } from "./ui/input"


const formSchema = authFormSchema('sign-up')
interface CustomInput {
  control: Control<z.infer<typeof formSchema>>,
  name: FieldPath<z.infer<typeof formSchema>>,
  label: string,
  placeholder: string
}
const CustomInput = ({ control, name, label, placeholder }: CustomInput) => {
  return (
    <FieldGroup>
            <Controller
              name={name}
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={`form-rhf-demo-${name}`}>
                    {label}
                  </FieldLabel>
                  <Input
                    {...field}
                    value={field.value ?? ""}
                    id={`form-rhf-demo-${name}`}
                    aria-invalid={fieldState.invalid}
                    placeholder={placeholder}
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} className="text-red-600"/>
                  )}
                </Field>
              )}
            />
           
          </FieldGroup>
  )
}

export default CustomInput
