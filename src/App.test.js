import { render, screen } from "@testing-library/react";
import App from "./App";

function mockFetch() {
  global.fetch = jest.fn((url) => {
    const u = String(url);
    if (u.endsWith("/user/list") || u.includes("/user/list")) {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve([]),
      });
    }
    if (u.includes("/photosOfUser/")) {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve([]),
      });
    }
    if (u.includes("/user/")) {
      return Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve({
            _id: "test",
            first_name: "Test",
            last_name: "User",
            location: "",
            description: "",
            occupation: "",
          }),
      });
    }
    return Promise.resolve({
      ok: true,
      json: () => Promise.resolve(null),
    });
  });
}

test("renders top bar with student name", async () => {
  mockFetch();
  render(<App />);
  expect(
    screen.getByText(/Nguyen Minh Dang - B23DCDT045/i),
  ).toBeInTheDocument();
  expect(await screen.findAllByText(/No users found/i)).toHaveLength(2);
});
