//var : - 


/* initialization - storing data while creating variable 
                    "const" must be declared initially (creating variable without data is not allowed)
                    "let" and "var" not mandatory to initialize.(creating variable without data is allowed)

Re -assignment  - updating existing value with new value
                  "const" won't allowed re-assignment (ex:- const pie=3.14;)
                  "let" and "var" allows re-assignment (ex:- let emp_name="Abhishek";
                                                                 emp_name="Abhi";)

Re-Declaration - declaring another variable with diffrent data with same variable name
                const value = 3.14;
                const value=10.24;
                const value="Bharat";
                "const" and "let" won't allow re-declaration
                "var" allows re-declartion

Scope -    "const" and "let" are block-scoped.
            "var" not block scoped 
            {
              const a=10;
              let b=20;
              var c=30;
            }
              console.log(a)  ->not defined
              console.log(b); ->not defined
              console.log(c);  ->30
            */


              let x=10;
              console.log(x+10);
              console.log(x);
              
              