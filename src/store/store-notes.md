after compailation import in turned into require because in package.json type is set to common.js
types and interference is to avoid typing error while enum will work in the browser
The import is diappeared form inventory.js is it was imported only for type checking and it is not need in run time
The .js.map file act as a transalator between the original and complied files without it the complied line from the original file is unknown for the coding agent and when we need to check the dev tool without the map it will become difficult with map file debugging in dev tool will show the original ts code.
.ts file is writing and type checking code and .js is compiled to run in the browser
when changed to toy tells it is not defined in category section
when if removed shows book possibile to undefined
return (product.price - (product.price * discount) / 100).toFixed(2); in this line tofixed will convert into string and the function expect number to return
"./Inventory.js"  -- in the case of case sensitive the imported file also need capital otherwise the erro will show that no module found
