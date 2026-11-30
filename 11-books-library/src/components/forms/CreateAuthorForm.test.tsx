import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test, vi } from "vitest";
import * as BooksAPI from "../../services/BooksAPI";
import CreateAuthorForm from "./CreateAuthorForm";

afterEach(() => {
	vi.restoreAllMocks();
});

test("validates the author name before saving", async () => {
	const user = userEvent.setup();
	const queryClient = new QueryClient();

	const createAuthor = vi.spyOn(BooksAPI, "createAuthor").mockResolvedValue({
		id: 1,
		name: "Astrid Lindgren",
		date_of_birth: "1907-11-14",
	});

	render(
		<QueryClientProvider client={queryClient}>
			<CreateAuthorForm />
		</QueryClientProvider>,
	);

	await user.clear(screen.getByLabelText(/author name/i));
	await user.type(screen.getByLabelText(/author name/i), " A ");
	await user.type(screen.getByLabelText(/date of birth/i), "1907-11-14");
	await user.click(screen.getByRole("button", { name: /create/i }));

	expect(createAuthor).not.toHaveBeenCalled();
	expect(await screen.findByText("An author has to have at least 3 characters")).toBeVisible();
});
