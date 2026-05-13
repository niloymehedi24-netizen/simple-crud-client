"use client";

import { AlertDialog, Button, Table } from "@heroui/react";
import Link from "next/link";
import React from "react";

const UsersTable = ({ users, deleteUsersAction }) => {
  const handleDelete = async (userId) => {
    await deleteUsersAction(userId);
  };

  return (
    <Table>
      <Table.ScrollContainer>
        <Table.Content aria-label="Team members" className="min-w-[600px]">
          <Table.Header>
            <Table.Column isRowHeader>Name</Table.Column>
            <Table.Column>Role</Table.Column>
            <Table.Column>Email</Table.Column>
            <Table.Column>Actions</Table.Column>
          </Table.Header>
          <Table.Body>
            {users.map((user) => (
              <Table.Row key={user._id}>
                <Table.Cell>{user.name}</Table.Cell>
                <Table.Cell>{user.role}</Table.Cell>
                <Table.Cell>{user.email}</Table.Cell>
                <Table.Cell>
                  <Link href={`/users/${user._id}`}>
                    <Button variant="danger-soft">Details</Button>
                  </Link>
                  <Link href={`/users/${user._id}/edit`}>
                    <Button variant="outline">Edit</Button>
                  </Link>
                  <AlertDialog>
                    <Button variant="danger">Delete</Button>
                    <AlertDialog.Backdrop>
                      <AlertDialog.Container>
                        <AlertDialog.Dialog className="sm:max-w-[400px]">
                          <AlertDialog.CloseTrigger />
                          <AlertDialog.Header>
                            <AlertDialog.Icon status="danger" />
                            <AlertDialog.Heading>
                              Ajiboner Jonno Delete Korbi?
                            </AlertDialog.Heading>
                          </AlertDialog.Header>
                          <AlertDialog.Body>
                            <p>
                              Eita Kintu Permanently Delete Hoye Jaabe!
                              <strong>{user.name}</strong> Tor Shob Data Delete
                              Hoye Jaabe. Pore Kannakati Koreo Kono Laav Nai!
                            </p>
                          </AlertDialog.Body>
                          <AlertDialog.Footer>
                            <Button slot="close" variant="tertiary">
                              Cancel Korte Parish
                            </Button>
                            <Button
                              onClick={() => {
                                handleDelete(user._id);
                              }}
                              slot="close"
                              variant="danger"
                            >
                              Shottiee Delete Korbi?
                            </Button>
                          </AlertDialog.Footer>
                        </AlertDialog.Dialog>
                      </AlertDialog.Container>
                    </AlertDialog.Backdrop>
                  </AlertDialog>
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Content>
      </Table.ScrollContainer>
    </Table>
  );
};

export default UsersTable;
