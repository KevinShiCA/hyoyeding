import { useCallback, useEffect, useState } from "react";
import {
  Button,
  Checkbox,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
  Spinner,
  HStack,
  VStack,
  Text,
  Input,
} from "@chakra-ui/react";
import { supabase } from "../supabase/client";
import "./AdminDashboardPage.css";
import { MailIcon, PhoneIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { User } from "@supabase/supabase-js";

export type BookingRequest = {
  id: number;
  name: string;
  email: string;
  phone_number: string;
  instagram_handle?: string;
  wedding_date_time?: string;
  ready_by_time?: string;
  getting_ready_location?: string;
  services?: string[];
  additional_notes?: string;
  created_at: string;
  completed_at?: string;
  deleted_at?: string;
};

const PAGE_SIZE = 10;

export function AdminDashboardPage() {
  const [user, setUser] = useState<User>();
  const navigate = useNavigate();

  useEffect(() => {
    // Check current session on mount
    async function checkUser() {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        navigate("/admin/login");
      } else {
        setUser(user);
      }
    }

    checkUser();

    const { data: subscription } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (event === "SIGNED_OUT" || !session) {
          navigate("/admin/login");
        } else if (event === "SIGNED_IN") {
          setUser(session.user);
        }
      }
    );

    return () => {
      subscription.subscription.unsubscribe();
    };
  }, [navigate]);

  if (!user) {
    return null;
  }

  return (
    <div className="admin-dashboard-page">
      <HStack justify="space-between">
        <h2 className="admin-dashboard-header">Hyoyeding Website Bookings</h2>

        <HStack gap={4}>
          <span>Logged in: {user.email}</span>
          <Button
            onClick={() => {
              supabase.auth.signOut();
            }}
          >
            Log out
          </Button>
        </HStack>
      </HStack>

      <BookingsTable />
    </div>
  );
}

export function BookingsTable() {
  const [bookings, setBookings] = useState<BookingRequest[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [includeCompleted, setIncludeCompleted] = useState(false);
  const [includeDeleted, setIncludeDeleted] = useState(false);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(handler);
  }, [search]);

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    let query = supabase
      .from("bookings")
      .select("*")
      .order("created_at", { ascending: false })
      .order("id", { ascending: false })
      .range(page * PAGE_SIZE, (page + 1) * PAGE_SIZE - 1);

    if (!includeCompleted) {
      query = query.is("completed_at", null);
    }
    if (!includeDeleted) {
      query = query.is("deleted_at", null);
    }

    if (debouncedSearch.trim()) {
      const term = `%${debouncedSearch.trim()}%`;
      query = query.or(
        `name.ilike.${term},email.ilike.${term},phone_number.ilike.${term},instagram_handle.ilike.${term},getting_ready_location.ilike.${term},additional_notes.ilike.${term}`
      );
    }

    const { data, error } = await query;

    if (error) {
      console.error(error);
      setBookings([]);
    } else {
      setBookings(data as BookingRequest[]);
    }
    setLoading(false);
  }, [debouncedSearch, includeCompleted, includeDeleted, page]);

  useEffect(() => {
    fetchBookings();
  }, [page, includeCompleted, includeDeleted, fetchBookings]);

  useEffect(() => {
    setPage(0);
  }, [debouncedSearch]);

  const toggleSelect = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const completeBookings = async (ids: number[]) => {
    const { error } = await supabase
      .from("bookings")
      .update({ completed_at: new Date().toISOString() })
      .in("id", ids);

    if (error) console.error(error);
    fetchBookings();
    setSelectedIds([]);
  };

  const deleteBookings = async (ids: number[]) => {
    const { error } = await supabase
      .from("bookings")
      .update({ deleted_at: new Date().toISOString() })
      .in("id", ids);

    if (error) {
      console.error(error);
    }

    fetchBookings();
    setSelectedIds([]);
  };

  const resetBookings = async (ids: number[]) => {
    const { error } = await supabase
      .from("bookings")
      .update({ deleted_at: null, completed_at: null })
      .in("id", ids);

    if (error) {
      console.error(error);
    }

    fetchBookings();
    setSelectedIds([]);
  };

  return (
    <VStack spacing={6} align="start">
      <VStack spacing={4} align="start">
        <Input
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          size="sm"
          width="100%"
          maxW="400px"
        />

        <HStack spacing={4}>
          <Checkbox
            isChecked={includeCompleted}
            onChange={(e) => setIncludeCompleted(e.target.checked)}
          >
            Show completed bookings
          </Checkbox>
          <Checkbox
            isChecked={includeDeleted}
            onChange={(e) => setIncludeDeleted(e.target.checked)}
          >
            Show deleted bookings
          </Checkbox>
        </HStack>
        <HStack spacing={4}>
          <Button
            colorScheme="green"
            onClick={() => completeBookings(selectedIds)}
            isDisabled={selectedIds.length === 0}
          >
            Complete Selected
          </Button>
          <Button
            colorScheme="red"
            onClick={() => deleteBookings(selectedIds)}
            isDisabled={selectedIds.length === 0}
          >
            Delete Selected
          </Button>
        </HStack>
      </VStack>

      {loading ? (
        <Spinner />
      ) : (
        <TableContainer>
          <Table variant="simple" size="sm" overflowX="auto">
            <Thead>
              <Tr>
                <Th style={{ padding: "0.8rem 0 0.8rem 1rem" }}>
                  <Checkbox
                    isChecked={
                      bookings.length > 0 &&
                      selectedIds.length === bookings.length
                    }
                    onChange={() =>
                      setSelectedIds(
                        selectedIds.length === bookings.length
                          ? []
                          : bookings.map((b) => b.id)
                      )
                    }
                  />
                </Th>
                <Th>ID</Th>
                <Th>Name</Th>
                <Th>Contact</Th>
                <Th>Wedding Details</Th>
                <Th>Services</Th>
                <Th>Additional Notes</Th>
                <Th>Booked On</Th>
                <Th>Status</Th>
                <Th>Actions</Th>
              </Tr>
            </Thead>
            <Tbody>
              {bookings.map((b) => (
                <Tr key={b.id}>
                  <Td verticalAlign="top">
                    <Checkbox
                      isChecked={selectedIds.includes(b.id)}
                      onChange={() => toggleSelect(b.id)}
                    />
                  </Td>
                  <Td verticalAlign="top">{b.id}</Td>
                  <Td verticalAlign="top">{b.name}</Td>
                  <Td verticalAlign="top">
                    <VStack gap={2} align="start">
                      <HStack gap={2}>
                        <MailIcon size={16} />
                        <span>{b.email}</span>
                      </HStack>
                      <HStack gap={2}>
                        <PhoneIcon size={16} />
                        <span>{b.phone_number}</span>
                      </HStack>
                    </VStack>
                  </Td>
                  <Td verticalAlign="top">
                    <VStack gap={2} align="start">
                      {b.wedding_date_time && (
                        <span style={{ lineHeight: "1.4rem" }}>
                          <strong style={{ fontWeight: "500" }}>
                            Ceremony date:
                          </strong>
                          <br />
                          {new Date(b.wedding_date_time).toLocaleString(
                            undefined,
                            {
                              year: "numeric",
                              month: "2-digit",
                              day: "2-digit",
                              hour: "2-digit",
                              minute: "2-digit",
                              hour12: false,
                            }
                          )}
                        </span>
                      )}
                      {b.ready_by_time && (
                        <span style={{ lineHeight: "1.4rem" }}>
                          <strong style={{ fontWeight: "500" }}>
                            Ready by:
                          </strong>
                          <br />
                          {b.ready_by_time.slice(0, 5)}
                        </span>
                      )}
                      {b.getting_ready_location && (
                        <span style={{ lineHeight: "1.4rem" }}>
                          <strong style={{ fontWeight: "500" }}>
                            Location:
                          </strong>
                          <br />
                          {b.getting_ready_location}
                        </span>
                      )}
                    </VStack>
                  </Td>
                  <Td
                    verticalAlign="top"
                    style={{
                      whiteSpace: "normal",
                      wordBreak: "break-word",
                      maxWidth: "18rem",
                      lineHeight: "1.4rem",
                    }}
                  >
                    {b.services?.join(", ") ?? "--"}
                  </Td>
                  <Td verticalAlign="top">{b.additional_notes ?? "--"}</Td>
                  <Td verticalAlign="top">
                    {new Date(b.created_at).toDateString()}
                  </Td>
                  <Td verticalAlign="top">
                    {b.deleted_at
                      ? "Deleted"
                      : b.completed_at
                      ? "Complete"
                      : "New"}
                  </Td>
                  <Td verticalAlign="top">
                    <HStack spacing={2}>
                      {(!!b.completed_at || !!b.deleted_at) && (
                        <Button
                          size="xs"
                          colorScheme="blue"
                          onClick={() => resetBookings([b.id])}
                        >
                          Reset
                        </Button>
                      )}
                      {!b.completed_at && !b.deleted_at && (
                        <Button
                          size="xs"
                          colorScheme="green"
                          onClick={() => completeBookings([b.id])}
                          isDisabled={!!b.completed_at}
                        >
                          Complete
                        </Button>
                      )}
                      {!b.completed_at && !b.deleted_at && (
                        <Button
                          size="xs"
                          colorScheme="red"
                          onClick={() => deleteBookings([b.id])}
                          isDisabled={!!b.deleted_at}
                        >
                          Delete
                        </Button>
                      )}
                    </HStack>
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </TableContainer>
      )}

      <HStack spacing={4} justify="center">
        <Button
          onClick={() => setPage((p) => Math.max(0, p - 1))}
          isDisabled={page === 0}
        >
          Previous
        </Button>
        <Text>Page {page + 1}</Text>
        <Button
          onClick={() => setPage((p) => p + 1)}
          isDisabled={bookings.length < PAGE_SIZE}
        >
          Next
        </Button>
      </HStack>
    </VStack>
  );
}
