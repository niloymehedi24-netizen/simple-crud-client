import React from "react";
import { getUsers } from "../lib/data";
import UsersTable from "../components/UsersTable";
import { createUser, deleteUser } from "../lib/actions";
import AddUserModal from "../components/AddUserModal";

const UsersPage = async () => {
  const users = await getUsers();
  return (
    <div className="p-25">
      <div className="flex justify-between">
        <h2 className="text-3xl font-bold text-green-500">
          User Management Page
        </h2>
        <AddUserModal createUserAction={createUser}></AddUserModal>
      </div>
      <h2>All users: {users.length}</h2>
      <UsersTable users={users} deleteUsersAction={deleteUser} />
    </div>
  );
};

export default UsersPage;
