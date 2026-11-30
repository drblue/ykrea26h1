import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { useForm, type SubmitHandler } from "react-hook-form";
import useCreateAuthor from "../../hooks/useCreateAuthor";
import type { NewAuthor } from "../../services/BooksAPI.types";

const CreateAuthorForm = () => {
	const { handleSubmit, register, reset, formState: { errors, isSubmitting } } = useForm<NewAuthor>();
	const createAuthorMutation = useCreateAuthor();

	const onCreateAuthorSubmit: SubmitHandler<NewAuthor> = (data) => {
		console.log("Submitted (and validated) data:", data);

		createAuthorMutation.mutate(data, {
			onSuccess: () => {
				// reset form 💣
				reset();
			},
		});
	}

	return (
		<Form onSubmit={handleSubmit(onCreateAuthorSubmit)}>
			<Form.Group className="mb-3" controlId="name">
				<Form.Label>Author Name</Form.Label>
				<Form.Control
					placeholder="Astrid Lindgren"
					type="text"
					{...register("name", {
						setValueAs: (value: string) => value.trim(),
						minLength: {
							message: "An author has to have at least 3 characters",
							value: 3,
						},
						required: {
							message: "An author has to have a name",
							value: true,
						},
					})}
				/>
				{errors.name && <p className="invalid">{errors.name.message}</p>}
			</Form.Group>

			<Form.Group className="mb-3" controlId="date_of_birth">
				<Form.Label>Date of Birth</Form.Label>
				<Form.Control
					type="date"
					{...register("date_of_birth", {
						required: {
							message: "An author has to have been born",
							value: true,
						},
					})}
				/>
				{errors.date_of_birth && <p className="invalid">{errors.date_of_birth.message}</p>}
			</Form.Group>

			<div className="d-flex justify-content-end">
				<Button variant="success" type="submit" disabled={isSubmitting}>
					Create
				</Button>
			</div>
		</Form>
	);
};

export default CreateAuthorForm;
