# GraphQL
- a query language
- alternative of REST API
- single endpoints

## Rest Api Problems
- Over fetching
- Undre fetching 
- uses different endpoints APIs for different data 

## Graph have three points
- query -> to read data
- mutation -> insert, update and delete
- subscription -> real time database updates (notification)

## Schema : structure of data (record)
it defines what data available and which type of operations you can perform 
```
type student{
    id: ID!, 
    name: String!,
    email: String!,
    rollNumber: String!
}
```

## Types

Int, Float, String, Boolean, ID

## Resolvers

javascript functions responsible for proveding the data requested by GraphQl.

```
const resolvers{
    Query:{
        students: ()=>students,

    }
}
```

