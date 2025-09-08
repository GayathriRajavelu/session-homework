// numbers from 1 to 100 with interval of 10
for(let i=1;i<100;i=i+10)
{
  console.log(i);
  }

  //print the number from 10 to 1
  for(let i=10;i>=1;i=i-1)
{
  console.log(i);
  }

  //print the number multiple of 2 until 10
  for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}

//Print the number from 100 to 1 with difference of 10

for (let i = 100; i >= 1;i=i-10) 
   {
    console.log(i);
  }

  /*write a function to print the eligible, not eligible voters separately from the list of array[18,17,16,15,10,8,7,9,35,40,86,75,0]
  note:  print invalid if the voter age is 0. */

var eligible = [];
var NotEligible = [];
var invalid = [];

function voters(arr) 
{
  for (let i = 0; i < arr.length; i++) // line 6
  {
    if (arr[i]==0)
    {
      invalid.push(arr[i]);
    }
    else if(arr[i] >= 18) 
    {
      eligible.push(arr[i]);
    }
    else
    {
      NotEligible.push(arr[i]);
      }
    
  }

  return {
    eligiblearray : eligible,
    NotEligiblearray : NotEligible,
    invalidarray : invalid
  }
}


console.log(voters([18, 17, 16, 15, 10, 8, 7, 9, 35, 40, 86, 75, 0]));

/*output: { eligiblearray: [ 18, 35, 40, 86, 75 ],
  NotEligiblearray: [ 17, 16, 15, 10, 8, 7, 9 ],
  invalidarray: [ 0 ] }  */ 