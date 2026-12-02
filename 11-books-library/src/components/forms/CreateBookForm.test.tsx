import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test, vi } from "vitest";
import * as BooksAPI from "../../services/BooksAPI";
import CreateBookForm from "./CreateBookForm";

afterEach(() => {
	vi.restoreAllMocks();
});

const author = { id: 1, name: "Astrid Lindgren", date_of_birth: "1907-11-14" };
const currentYear = new Date().getFullYear();

const validBook = {
	title: "Pippi",
	authorId: "1",
	pages: "1",
	published: "1945",
};

const renderForm = async () => {
	vi.spyOn(BooksAPI, "getAuthors").mockResolvedValue([author]);
	const createBook = vi.spyOn(BooksAPI, "createBook").mockResolvedValue({
		id: 1,
		title: "Pippi",
		authorId: 1,
		pages: 1,
		published: 1945,
	});
	const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });

	render(
		<QueryClientProvider client={queryClient}>
			<CreateBookForm />
		</QueryClientProvider>,
	);
	await screen.findByRole("option", { name: author.name });
	return createBook;
};

const fillForm = async (
	user: ReturnType<typeof userEvent.setup>,
	overrides: Partial<typeof validBook> = {},
) => {
	const book = { ...validBook, ...overrides };

	await user.type(screen.getByLabelText(/title/i), book.title);
	if (book.authorId) {
		await user.selectOptions(screen.getByLabelText(/author/i), book.authorId);
	}
	await user.type(screen.getByLabelText(/pages/i), book.pages);
	await user.type(screen.getByLabelText(/published/i), book.published);
};

test("requires all fields and a selected author", async () => {
	const user = userEvent.setup();
	const createBook = await renderForm();

	await user.click(screen.getByRole("button", { name: /create/i }));

	expect(await screen.findByText("An book has to have a title")).toBeVisible();
	expect(screen.getByText("You have to select an author")).toBeVisible();
	expect(screen.getByText("An book has to have pages")).toBeVisible();
	expect(screen.getByText("An book has to have been published")).toBeVisible();
	expect(createBook).not.toHaveBeenCalled();
});

test.each([
	{
		description: "a whitespace-only title",
		book: { title: "   " },
		message: "An book has to have a title",
	},
	{
		description: "a title shorter than three characters after trimming",
		book: { title: " AB " },
		message: "An book title has to have at least 3 characters",
	},
	{
		description: "no selected author",
		book: { authorId: "" },
		message: "You have to select an author",
	},
	{
		description: "zero pages",
		book: { pages: "0" },
		message: "An book pages has to have at 1 page",
	},
	{
		description: "a year before 1440",
		book: { published: "1439" },
		message: "An book published has to have been published 1440 or later",
	},
	{
		description: "a future year",
		book: { published: String(currentYear + 1) },
		message: `A book can't be published later than ${currentYear}`,
	},
])("rejects $description", async ({ book, message }) => {
	const user = userEvent.setup();
	const createBook = await renderForm();

	await fillForm(user, book);
	await user.click(screen.getByRole("button", { name: /create/i }));

	expect(await screen.findByText(message)).toBeVisible();
	expect(createBook).not.toHaveBeenCalled();
});

test.each([1440, currentYear])("accepts boundary year %i and resets after saving", async (year) => {
	const user = userEvent.setup();
	const createBook = await renderForm();

	await fillForm(user, { title: " ABC ", published: String(year) });
	await user.click(screen.getByRole("button", { name: /create/i }));

	await waitFor(() => {
		expect(createBook.mock.calls[0]?.[0]).toEqual(expect.objectContaining({
			title: "ABC",
			authorId: 1,
			published: year,
		}));
	});
	await waitFor(() => expect(screen.getByLabelText(/title/i)).toHaveValue(""));
});

test("sends the page count as a number", async () => {
	const user = userEvent.setup();
	const createBook = await renderForm();

	await fillForm(user);
	await user.click(screen.getByRole("button", { name: /create/i }));

	await waitFor(() => expect(createBook).toHaveBeenCalled());
	expect(createBook.mock.calls[0]?.[0].pages).toBe(1);
});
