import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, test, vi } from "vitest";
import * as BooksAPI from "../../services/BooksAPI";
import CreateAuthorForm from "./CreateAuthorForm";

afterEach(() => {
	vi.restoreAllMocks();
});

test.skip("validates the author name before saving", async () => {
	const user = userEvent.setup();
	const queryClient = new QueryClient();

	vi.spyOn(BooksAPI, "createAuthor").mockResolvedValue({
		id: 1,
		name: "Astrid Lindgren",
		date_of_birth: "1907-11-14",
	});

	render(
		<QueryClientProvider client={queryClient}>
			<CreateAuthorForm />
		</QueryClientProvider>,
	);

	await user.type(screen.getByLabelText(/date of birth/i), "1907-11-14");

	// TODO: Enter the author name and click Create.
	// TODO: Assert what the user sees and whether createAuthor was called.
});
