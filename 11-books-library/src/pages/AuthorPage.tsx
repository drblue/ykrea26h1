import Card from "react-bootstrap/Card";
import { useParams } from "react-router";
import WarningAlert from "../components/alerts/WarningAlert";
import CreateBookForm from "../components/forms/CreateBookForm";
import BookList from "../components/lists/BookList";
import useAuthor from "../hooks/useAuthor";

const AuthorPage = () => {
	const { id } = useParams();
	const authorId = Number(id);
	const { data: author, isError, isLoading } = useAuthor(authorId);

	return (
		<>
			{isError && (
				<WarningAlert>
					An terrible, inexplicable error occurred while fetching authors. It wasn't me!
				</WarningAlert>
			)}

			{isLoading && <p>Loading author...</p>}

			{author && (
				<>
					<title>{"Author: " + author.name}</title>
					<h1 className="mb-3">{author.name}</h1>

					<p>Born: {author.date_of_birth}</p>

					<h2>Books</h2>
					<BookList books={author.books} />

					<hr className="mb-5" />

					<Card>
						<Card.Body>
							<Card.Title>Create Book</Card.Title>

							<CreateBookForm authorId={authorId} />
						</Card.Body>
					</Card>
				</>
			)}
		</>
	);
};

export default AuthorPage;
