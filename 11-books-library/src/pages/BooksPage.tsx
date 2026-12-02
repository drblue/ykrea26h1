import Card from "react-bootstrap/Card";
import WarningAlert from "../components/alerts/WarningAlert";
import CreateBookForm from "../components/forms/CreateBookForm";
import BookList from "../components/lists/BookList";
import useBooks from "../hooks/useBooks";

const BooksPage = () => {
	const { data: books, isError, isLoading } = useBooks();

	return (
		<>
			<title>Books</title>
			<h1 className="mb-3">Books</h1>

			{isError && (
				<WarningAlert>
					An terrible, inexplicable error occurred while fetching books. It wasn't me!
				</WarningAlert>
			)}

			{isLoading && <p>Loading books...</p>}

			{books && <BookList books={books} />}

			<hr className="mb-5" />

			<Card>
				<Card.Body>
					<Card.Title>Create Book</Card.Title>

					<CreateBookForm />
				</Card.Body>
			</Card>
		</>
	);
};

export default BooksPage;
