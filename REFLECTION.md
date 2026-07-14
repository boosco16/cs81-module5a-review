### What did you learn from reading and commenting on this code?
Before reading and commenting on this code, I kind of knew of map, filter, and reducem but I usually mixed them up. Going throgh the code line by line
helped clarify the differnces.

- map() = same number of items in, same number out, just changed
- filter() = might end up with fewer items, nothing is changed, just kept or thrown out.
- reduce() = ends up as one single value at the end, not an array anymore.

### What was the most confusing part?
For me, the ...new Set(names) line tookt the longest to actually understand. I understood that Set() removes duplicates, but I didn't get why you 
can't just use the Set() directly. Then, I realized that Set() isn't actually a real array like map() or filter(). The ... before spreads the Set() 
back out making it into a normal array. I had to do some external research to understand that one as it wasn't obvious from reading the code alone. 
