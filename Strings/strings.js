// Longest palindromic substring  

function longestPalindrome(str){

if(str.length < 2)return str;
let start = 0;
let maxLength = 1;

//creating helper function
function expand(left,right){
    while(left>=0 && right <str.length && str[left] === str[right]){
        left--;
        right++;
    }
    let length = right-left-1;
    if(length > maxLength){
        maxLength = length;
        start = left + 1;
    }
    
}   for(let i=0;i<str.length;i++){
        expand(i,i);//for Odd Length
        expand(i,i+1);//for Even Length
    }
    return str.substring(start,start+maxLength);
}

console.log(longestPalindrome("babad"));      
console.log(longestPalindrome("racecar"));    
console.log(longestPalindrome("abacaba"));    
console.log(longestPalindrome("cbbd"));       
console.log(longestPalindrome("aaaa")); 





// Implement a template literal engine 

function render(template, data) {
    return template.replace(/{{(.*?)}}/g, (match, key) => {
        key = key.trim();

        if (key in data) {
            return data[key];
        }

        return `[missing:${key}]`;
    });
}

// Test Cases
console.log(
    render(
        'Hello {{name}}, {{count}} msgs',
        {
            name: 'Arjun',
            count: 5
        }
    )
);

console.log(
    render(
        'Hi {{name}}, age {{age}}',
        {
            name: 'Ali'
        }
    )
);



// Anagram grouping

function groupAnagrams(words) {
    const map = new Map();

    for (const word of words) {
        const key = word.split('').sort().join('');

        if (!map.has(key)) {
            map.set(key, []);
        }

        map.get(key).push(word);
    }

    return Array.from(map.values());
}

// Test case
console.log(
    groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat'])
);