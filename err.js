function subtract(a,b) {
  try {
    if (isNaN(a)||isNaN(b)) 
      {
      throw "Invalid input";
      }
        return a - b;
      } catch(err)
       {
        console.error(err);
      }
    }
    let a="ab";
    let b=2;
    let result=subtract(a, b);
    console.log("result:" +result);