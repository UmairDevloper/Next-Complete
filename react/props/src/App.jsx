import React from "react";
import "./App.css";
import Card from "./components/Card";

const App = () => {
  const data = [
    { id: 1, company_name: "Apple", job_title: "AI Engineer", salary: 150 },
    {
      id: 2,
      company_name: "Netflix",
      job_title: "Software Engineer",
      salary: 120,
    },
    { id: 3, company_name: "Amazon", job_title: "AI Developer", salary: 200 },
  ];
  return (
    <div className="m-body">
      {data.map((item) => {
        return (
          <Card
            key={item.id}
            name={item.company_name}
            title={item.job_title}
            salary={item.salary}
          />
        );
      })}
    </div>
  );
};

export default App;
