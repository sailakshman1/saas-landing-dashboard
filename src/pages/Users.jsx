import { useMemo, useState } from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import EmptyState from "../components/ui/EmptyState";
import ErrorState from "../components/ui/ErrorState";
import Input from "../components/ui/Input";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import Modal from "../components/ui/Modal";
import Select from "../components/ui/Select";
import useUsers from "../hooks/useUsers";

const PAGE_SIZE = 4;

const sortOptions = [
  { value: "asc", label: "A–Z" },
  { value: "desc", label: "Z–A" },
];

function UserDetailContent({ user }) {
  if (!user) {
    return null;
  }

  return (
    <dl className="grid grid-cols-1 gap-3 text-sm text-[var(--text-muted,#9E9E9E)] sm:grid-cols-2">
      <div>
        <dt className="text-[var(--text-muted,#9E9E9E)]">Name</dt>
        <dd className="mt-1 text-[var(--text-primary,#FFFFFF)]">{user.name}</dd>
      </div>
      <div>
        <dt className="text-[var(--text-muted,#9E9E9E)]">Email</dt>
        <dd className="mt-1 text-[var(--text-primary,#FFFFFF)] break-all">
          {user.email}
        </dd>
      </div>
      <div>
        <dt className="text-[var(--text-muted,#9E9E9E)]">Phone</dt>
        <dd className="mt-1 text-[var(--text-primary,#FFFFFF)]">
          {user.phone}
        </dd>
      </div>
      <div>
        <dt className="text-[var(--text-muted,#9E9E9E)]">Website</dt>
        <dd className="mt-1 text-[var(--text-primary,#FFFFFF)]">
          {user.website}
        </dd>
      </div>
      <div>
        <dt className="text-[var(--text-muted,#9E9E9E)]">Company</dt>
        <dd className="mt-1 text-[var(--text-primary,#FFFFFF)]">
          {user.company?.name || "—"}
        </dd>
      </div>
      <div>
        <dt className="text-[var(--text-muted,#9E9E9E)]">City</dt>
        <dd className="mt-1 text-[var(--text-primary,#FFFFFF)]">
          {user.address?.city || "—"}
        </dd>
      </div>
    </dl>
  );
}

export default function Users() {
  const { users, loading, error, refetch } = useUsers();
  const [query, setQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const [page, setPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState(null);

  const filteredUsers = useMemo(() => {
    const loweredQuery = query.trim().toLowerCase();

    const visibleUsers = users.filter((user) => {
      if (!loweredQuery) {
        return true;
      }

      const candidate = `${user.name} ${user.email}`.toLowerCase();
      return candidate.includes(loweredQuery);
    });

    visibleUsers.sort((firstUser, secondUser) => {
      const firstName = firstUser.name.toLowerCase();
      const secondName = secondUser.name.toLowerCase();

      return sortOrder === "asc"
        ? firstName.localeCompare(secondName)
        : secondName.localeCompare(firstName);
    });

    return visibleUsers;
  }, [users, query, sortOrder]);

  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);

  const paginatedUsers = useMemo(() => {
    const startIndex = (currentPage - 1) * PAGE_SIZE;
    return filteredUsers.slice(startIndex, startIndex + PAGE_SIZE);
  }, [filteredUsers, currentPage]);

  const handleQueryChange = (event) => {
    setQuery(event.target.value);
    setPage(1);
  };

  const handleSortChange = (event) => {
    setSortOrder(event.target.value);
    setPage(1);
  };

  return (
    <DashboardLayout title="Users">
      <section className="min-w-0" aria-label="Users management">
        <Card className="border border-[var(--panel-border,#222228)] p-4 sm:p-6">
          <form
            className="grid grid-cols-1 gap-4 md:grid-cols-[1fr_220px]"
            onSubmit={(event) => event.preventDefault()}
          >
            <div>
              <label
                htmlFor="users-search"
                className="mb-2 block text-sm text-[var(--text-muted,#9E9E9E)]"
              >
                Search users
              </label>
              <Input
                id="users-search"
                type="search"
                placeholder="Search by name or email"
                value={query}
                onChange={handleQueryChange}
              />
            </div>
            <div>
              <label
                htmlFor="users-sort"
                className="mb-2 block text-sm text-[var(--text-muted,#9E9E9E)]"
              >
                Sort
              </label>
              <Select
                id="users-sort"
                options={sortOptions}
                value={sortOrder}
                onChange={handleSortChange}
              />
            </div>
          </form>
        </Card>

        <div className="mt-4">
          {loading ? (
            <div className="flex min-h-[240px] items-center justify-center rounded-[10px] border border-[var(--panel-border,#222228)] bg-[var(--panel-bg,#18181C)] p-6">
              <LoadingSpinner label="Loading users" />
            </div>
          ) : null}

          {!loading && error ? (
            <ErrorState
              title="Failed to load users"
              description={error}
              action={
                <Button type="button" onClick={refetch}>
                  Retry
                </Button>
              }
            />
          ) : null}

          {!loading && !error && paginatedUsers.length === 0 ? (
            <EmptyState
              title="No users found"
              description="Try updating your search query or sort option."
            />
          ) : null}

          {!loading && !error && paginatedUsers.length > 0 ? (
            <>
              <div className="grid grid-cols-1 gap-4 md:hidden">
                {paginatedUsers.map((user) => (
                  <Card
                    key={user.id}
                    className="border border-[var(--panel-border,#222228)] p-4 focus-within:border-[var(--focus-accent,#FFFFFF)]"
                  >
                    <h2 className="text-lg font-semibold text-[var(--text-primary,#FFFFFF)]">
                      {user.name}
                    </h2>
                    <p className="mt-2 text-sm text-[var(--text-muted,#9E9E9E)] break-all">
                      {user.email}
                    </p>
                    <p className="mt-1 text-sm text-[var(--text-muted,#9E9E9E)]">
                      {user.company?.name}
                    </p>
                    <Button
                      type="button"
                      variant="secondary"
                      className="mt-4 w-full"
                      onClick={() => setSelectedUser(user)}
                    >
                      View Details
                    </Button>
                  </Card>
                ))}
              </div>

              <div className="hidden min-w-0 overflow-x-auto rounded-[10px] border border-[var(--panel-border,#222228)] bg-[var(--panel-bg,#18181C)] md:block">
                <table
                  className="min-w-full text-left text-sm"
                  aria-label="Users table"
                >
                  <thead className="border-b border-[var(--panel-border,#222228)] text-[var(--text-muted,#9E9E9E)]">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-medium">
                        Name
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        Email
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        Company
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedUsers.map((user) => (
                      <tr
                        key={user.id}
                        className="border-b border-[var(--panel-border,#222228)]/70 last:border-b-0 focus-within:bg-[var(--panel-bg-soft,#111114)]"
                      >
                        <td className="px-4 py-3 text-[var(--text-primary,#FFFFFF)]">
                          {user.name}
                        </td>
                        <td className="px-4 py-3 text-[var(--text-muted,#9E9E9E)] break-all">
                          {user.email}
                        </td>
                        <td className="px-4 py-3 text-[var(--text-muted,#9E9E9E)]">
                          {user.company?.name}
                        </td>
                        <td className="px-4 py-3">
                          <Button
                            type="button"
                            variant="secondary"
                            onClick={() => setSelectedUser(user)}
                          >
                            View Details
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <nav
                className="mt-4 flex flex-col items-center justify-between gap-3 sm:flex-row"
                aria-label="Pagination"
              >
                <p className="text-sm text-[var(--text-muted,#9E9E9E)]">
                  Page {currentPage} of {totalPages}
                </p>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() =>
                      setPage((previousPage) => Math.max(1, previousPage - 1))
                    }
                    disabled={currentPage === 1}
                  >
                    Previous
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() =>
                      setPage((previousPage) =>
                        Math.min(totalPages, previousPage + 1),
                      )
                    }
                    disabled={currentPage === totalPages}
                  >
                    Next
                  </Button>
                </div>
              </nav>
            </>
          ) : null}
        </div>
      </section>

      <Modal
        open={Boolean(selectedUser)}
        onClose={() => setSelectedUser(null)}
        title={selectedUser ? `${selectedUser.name} details` : "User details"}
      >
        <UserDetailContent user={selectedUser} />
        <div className="mt-6 flex justify-end">
          <Button
            type="button"
            variant="secondary"
            onClick={() => setSelectedUser(null)}
          >
            Close
          </Button>
        </div>
      </Modal>
    </DashboardLayout>
  );
}
