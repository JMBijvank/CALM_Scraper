const express = require('express');
const axios = require('axios');

const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));  // << IMPORTANT: parse form data
app.use(express.json());                          // parse JSON bodies if needed

// Serve the HTML form at GET /EmployeeMaintain
app.get('/', async (req, res) => {
try {
    res.send(`
      <h2>Employee Maintain Form</h2>
      <form method="POST" action="/EmployeeMaintain">
        <label>Fullname: <input type="text" name="Fullname" required maxlength="50" /></label><br/><br/>
        <label>BirthDate: <input type="date" name="BirthDate" required /></label><br/><br/>
        <label>Anniversary: <input type="date" name="Anniversary" required /></label><br/><br/>
        <label>EMail: <input type="email" name="EMail" required maxlength="255" /></label><br/><br/>
        <label>Mobile: <input type="text" name="Mobile" required maxlength="15" /></label><br/><br/>
        <button type="submit">Add / Update Employee</button>
      </form>

      <h2>Current Employees</h2>
      <table border="1" cellpadding="5" cellspacing="0">
        <thead>
          <tr>
            <th>Fullname</th>
            <th>BirthDate</th>
            <th>Anniversary</th>
            <th>EMail</th>
            <th>Mobile</th>
          </tr>
        </thead>
        <tbody>

        </tbody>
      </table>
    `);

  } catch (err) {
    console.error('Error fetching employees:', err);
    res.status(500).send('Database error');
  }
});

/// Start the server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
