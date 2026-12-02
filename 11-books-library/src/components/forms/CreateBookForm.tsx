import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { useForm, type SubmitHandler } from "react-hook-form";
import useAuthors from "../../hooks/useAuthors";
import useCreateBook from "../../hooks/useCreateBook";
import type { NewBook } from "../../services/BooksAPI.types";

const currentYear = new Date().getFullYear();

interface CreateBookFormProps {
	authorId?: number;
}

const CreateBookForm = ({ authorId }: CreateBookFormProps) => {
	const { handleSubmit, register, reset, formState: { errors, isSubmitting } } = useForm<NewBook>();
	const { data: authors } = useAuthors();
	const createBookMutation = useCreateBook();

	const onCreateBookSubmit: SubmitHandler<NewBook> = (formData) => {
		// console.log("Submitted formdata:", formData);

		const data = authorId ? { ...formData, authorId } : formData;
		// console.log("Data that will be mutated:", data);

		createBookMutation.mutate(data, {
			onSuccess: () => {
				// reset form 💣
				reset();
			},
		});
	}

	const sortedAuthors = authors && authors.sort((a, b) => a.name.localeCompare(b.name));

	return (
		<Form onSubmit={handleSubmit(onCreateBookSubmit)}>
			<Form.Group className="mb-3" controlId="title">
				<Form.Label>Title</Form.Label>
				<Form.Control
					placeholder="The Hitchhiker's Guide to the Galaxy"
					type="text"
					{...register("title", {
						setValueAs: (value: string) => value.trim(),
						minLength: {
							message: "An book title has to have at least 3 characters",
							value: 3,
						},
						required: {
							message: "An book has to have a title",
							value: true,
						},
					})}
				/>
				{errors.title && <p className="invalid">{errors.title.message}</p>}
			</Form.Group>

			{!authorId && <Form.Group className="mb-3" controlId="authorId">
				<Form.Label>Author</Form.Label>
				<Form.Select
					disabled={!sortedAuthors}
					{...register("authorId", {
						min: 1,
						required: {
							message: "A book has to have an author",
							value: true,
						},
						valueAsNumber: true,
						validate: (val: number) => !Number.isNaN(val) || "You have to select an author",
					})}
				>
					{sortedAuthors && (
						<>
							<option>Choose an author</option>
							{sortedAuthors.map(author => (
								<option key={author.id} value={author.id}>{author.name}</option>
							))}
						</>
					)}
				</Form.Select>
				{errors.authorId && <p className="invalid">{errors.authorId.message}</p>}
			</Form.Group>}

			<Form.Group className="mb-3" controlId="pages">
				<Form.Label>Pages</Form.Label>
				<Form.Control
					placeholder="224"
					type="number"
					{...register("pages", {
						min: {
							message: "An book pages has to have at 1 page",
							value: 1,
						},
						required: {
							message: "An book has to have pages",
							value: true,
						},
						valueAsNumber: true,
					})}
				/>
				{errors.pages && <p className="invalid">{errors.pages.message}</p>}
			</Form.Group>

			<Form.Group className="mb-3" controlId="published">
				<Form.Label>Published</Form.Label>
				<Form.Control
					placeholder="1979"
					type="number"
					{...register("published", {
						min: {
							message: "An book published has to have been published 1440 or later",
							value: 1440,
						},
						max: {
							message: `A book can't be published later than ${currentYear}`,
							value: currentYear,
						},
						required: {
							message: "An book has to have been published",
							value: true,
						},
						valueAsNumber: true,
					})}
				/>
				{errors.published && <p className="invalid">{errors.published.message}</p>}
			</Form.Group>

			<div className="d-flex justify-content-end">
				<Button variant="success" type="submit" disabled={isSubmitting || !authors}>
					Create
				</Button>
			</div>
		</Form>
	);
};

export default CreateBookForm;
