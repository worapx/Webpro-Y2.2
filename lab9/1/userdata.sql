CREATE TABLE userdata (
    ID integer PRIMARY KEY AUTOINCREMENT NOT NULL,
    FirstName NVARCHAR(20)  NOT NULL,
    LastName NVARCHAR(20)  NOT NULL,
    Username NVARCHAR(30) NOT NULL,
    Password NVARCHAR(24) NOT NULL,
    Email NVARCHAR(60) NOT NULL
);

INSERT INTO userdata (ID, FirstName, LastName, Username, Password, Email) VALUES (1, 'John', 'Doe', 'johndoe', 'password123', 'johndoe@example.com');
INSERT INTO userdata (ID, FirstName, LastName, Username, Password, Email) VALUES (2, 'Jane', 'Smith', 'janesmith', 'securepass', 'janesmith@example.com');
INSERT INTO userdata (ID, FirstName, LastName, Username, Password, Email) VALUES (3, 'Emily', 'Johnson', 'emilyj', 'mypassword', 'emilyj@example.com');
INSERT INTO userdata (ID, FirstName, LastName, Username, Password, Email) VALUES (4, 'Michael', 'Brown', 'mikeb', 'pass1234', 'mikeb@example.com');
INSERT INTO userdata (ID, FirstName, LastName, Username, Password, Email) VALUES (5, 'Chris', 'Lee', 'chrislee', 'abc12345', 'chrislee@example.com');
INSERT INTO userdata (ID, FirstName, LastName, Username, Password, Email) VALUES (6, 'Sara', 'Davis', 'sarahd', 'password1', 'sarad@example.com');
