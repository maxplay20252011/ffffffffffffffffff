import { useState, useEffect, useRef, useCallback } from "react";

// ── IMÁGENES (base64 compacto - usando emoji como placeholder visual) ──
const IMG = {
  topline:"data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAAoACgDASIAAhEBAxEB/8QAGgAAAgMBAQAAAAAAAAAAAAAAAAUBBAYDB//EACkQAAIBBAEDBAIDAAAAAAAAAAABAgMEERIhMUFRBRNhcRQiMoGR/8QAGAEAAwEBAAAAAAAAAAAAAAAAAAECAwX/xAAcEQACAgMBAQAAAAAAAAAAAAABAgAREjFBUf/aAAwDAQACEQMRAD8A6BhYFvLWOo0EsHU8S1RFfaO1jlxnFVPEp4ZPJX9IrKcctuvKkPJTxuVjSLQUFT0SPuaRZ+oY9Qoy5GKnKLXB05cZSUVRLgp3cuUqR2PeqV4lrYlJRiuEHdKlyH5xrAjGGWb8k/lVL3IjYbUFbRqfgjaTVlunVzV7XO9BVwuV1ZSpEVfstlmXEqLPJIjHdKm7NSanMbOxLSPKuW1SqAHvwi7IbAJEuTJCFVbCMgH//Z",
  beldent:"data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/wAARCAAoACgDASIAAhEBAxEB/8QAGgAAAwEBAQEAAAAAAAAAAAAAAAQFBgMHAv/EACsQAAIBAwMDBAEFAQAAAAAAAAECAwQRITEFEkFhBhNRcRQiMoHB0eH/xAAYAQADAQEAAAAAAAAAAAAAAAABAgMABP/EAB0RAAMAAgMBAQAAAAAAAAAAAAABAgMRITESQUH/2gAMAwEAAhEDEQA/AOuuTOABv3GwA6ms94srtCgBKx4kbyPsa1nqGX6yCMbeGNPIHqUH1ZfQbk1x2XxUcFqLW5kdmSQs7SrpVrDJSyBufP5o1tSQnirxPb9QdFDp9Jkn5XOR8eLVovUFbHqUDvnUMr2tvMx9L5TpPt+Gxjb6zfPtVVaKlqajVbbR6l1LcyO0lSuXJwuD/WKKKSb3GaFLVOKw0kqVKzJJGSvLUPCo4/iVEb68B+1iiiqJ1ZP//Z",
  bc:"data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/wAARCAAoACgDASIAAhEBAxEB/8QAGQAAAgMBAAAAAAAAAAAAAAAAAAUBBAYC/8QAKhAAAQMDAwMEAgMAAAAAAAAAAQIDBAURITESBhNBUWEUgZGhscH/xAAYAQEBAQEBAAAAAAAAAAAAAAAAAQIDBf/EABkRAQEBAQEBAAAAAAAAAAAAAAEAAhExQf/aAAwDAQACEQMRAD8A7FgoKJ4t7HNfaK2FzEiJJG7GKXHG1NhvSFBOyLXRNuqBZ8kbLVWF2Yko6ZLGIqK16Z0yZIpkKd4ZFN8iFMJRhWAGkFkgZJHcJwPUFVtpkq+TXRpSAWHSG9I2K0R2FNx5b0bwfYgHuCBskq2VhwRqXKlOOHOoIU5IBJI3KWiMgEcRRKB8X7JyFBJIPr0CfFLLLCnqtJLbxT9tpyOtqnp7SlLAUMH2AH6gfyB8u6s+VVFEUx48bKnylJxkEeSx7FS06dKDrKRkkk6RyPP4ooorF5P/9k=",
  tang:"data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/wAARCAAoACgDASIAAhEBAxEB/8QAGgAAAgMBAQAAAAAAAAAAAAAAAAMCBAUGB//EACoQAAIBAwQCAQMFAAAAAAAAAAABAgMEERIhMQVBUWETFCIjMoGRsf/xAAYAQEBAQEBAAAAAAAAAAAAAAAAAQIDBf/EABkRAQEBAQEBAAAAAAAAAAAAAAEAEQIxEv/aAAwDAQACEQMRAD8A6NRUwjO1F7bUHx9VyNxbfNknO6OSJbj/AE1LBbS3n3Mk0ULQVTq1zNIFkyE0bA5Pjt/E68aTioq4q0kvjBL9Yk9sxQqoqOYjVbZnUMjsBYYYjbp/q48jl4uRVDLG5p5d1OUBZbHYf7cNxbpXr2vbpHe3SWhq51rXRsqxPCiKCvO5F3I3HXD+Gc0a5blSSzBYzqCgkMXHPILQcnO26+fupKX6VPiW7w5/HqUJb7HJLj+SXqqdIJMRqd2IJKt5v/Y2rnO7rDR39c7UJasanFkjeSJjq5RkL7Ox5oortZFJUGWKeSXVwVbj04DQRRSf/9k=",
  rex:"data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/wAARCAAoACgDASIAAhEBAxEB/8QAGQAAAgMBAAAAAAAAAAAAAAAABAUAAwYC/8QAKhAAAgIBAwMEAgIDAAAAAAAAAQIDBAURITESBhNBUWFxFCIjgZGh/8QAGQEBAQADAQAAAAAAAAAAAAAAAQACAwUE/8QAHBEAAgIDAQEAAAAAAAAAAAAAAAECEQMSITFB/9oADAMBAAERA0EAn2l3b22ZWc0ksuZbYq9iLbPyTiWDQlHK23FJLNI2O22dO9C2h3F1rJKpFN8sU07u0XT8m24cqLlWkPvtlX3r8FatVq1xv6VZK25o7tYZ8ks36aSLhMdUOC0SkU6VZVHKkAHAPfpjXsVFRcP3UjUAAADOBwMa9UoAAAAABhA05PqYLVKTLd4ysLDxmIqTgxmIqfMZ4PmVhJiGKCJxnLuR0N0+Z8njXKCjQGNOIEd+AeSAfAHkgjuFChFY//Z",
  clubsocial:"data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/wAARCAAoACgDASIAAhEBAxEB/8QAGwAAAgMBAQEAAAAAAAAAAAAAAAUEBgcCAQP/8QAMRAAAgIBAwMCBAUEAwAAAAAAAQIDBAURITESBhNBUWEHIjFxgZGhFBUiQlLB8P/8QAGQEAAgMBAAAAAAAAAAAAAAAAAgMAAQQF/8QAIBEAAgICAgMBAAAAAAAAAAAAAQIAAxEhMRJBYVH/2gAMAwEAAREDA0EAnnUzDJ9V1OFhLJbmE0UrQXtLLFpWr5UuOaHSV3rXyeS2VHluWTHWqpK7ynK4Xb3N7X5u8fNa0F/JW0P8oTfXQjOmVGGj6fiyuZJZ5bVycvNJLIqtId2Oa3oAAfWLzJaqQzQOHjlRXRj3DAEfmN22JyraluWXE9ZJ6dKyvFqiEAcX8r2eV/yEfvZlLkrMHUWY4v01G09aUgjUKigDf0A4g+SfXkuCzW2k0K0w5sEcbdN0+9e+MrrtMrWuVqR0LH1YXLwgx0GI4BjYJSB3xsMduSVNjVkQ+QDnwYlWl3Y0ryL9G/bxjNsT4qGjQlpFP/AFtXPVVVZ5Rz0yPiOY7sVaNm7oJFWPYmO2g6NlOjIxVcDmQfJ0vQqxUY5JEBdlBON8DG0kAAABx0AAAAAAAAAAAAf//Z",
  cofler:"data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/wAARCAAoACgDASIAAhEBAxEB/8QAGgAAAgMBAQAAAAAAAAAAAAAAAAYBBAUHA//8QAKxAAAQMDBAECBgMAAAAAAAAAAQIDBAAFERIhMQYTFEFRBxUiI2FxgZH/xAAYAQEBAQEBAAAAAAAAAAAAAAAAAQMCBP/EAB8RAQABBAIDAAAAAAAAAAAAAAABAgMREiExQVH/2gAMAwEAAREDA0EAntGpLF3ZS4y4FpJwlQ2UD5HjFEXXTaJqH2EKaJSjclON8etaC6dW0kPPTGpTaJjCvlIcWVhQ4WopSrGCMg5ANa9hqXZnWXZMpoNnzpbFnkIxnHCFdwe9Ie6E9tF7vDqnpKmIikNjBUpXVvHvVqLHp8EflYaUf5KlL/mpA0UwhmI0B/ItKf8ASRRRRLJ//9k=",
  shot:"data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/wAARCAAoACgDASIAAhEBAxEB/8QAGgAAAgMBAQAAAAAAAAAAAAAAAAYEBQcCA//8QAMBAAAQMDAgUCBAcAAAAAAAAAAQIDBAURITEGEhMiQVFhFWJxkgckMoGRoeHw/8QAGQEBAAIDAAAAAAAAAAAAAAAAAQMGAAIEBf/EABwRAAICAwEBAAAAAAAAAAAAAAECAAMREyExQf/2gAMAwEAAREDA0EAn3VgqMJwmTIbYaDzylOHHoO5+BWJSY8qGl6PcDJQnlOHD0UO4KRkfYiqHPsyprIZEttClHiJR+mPb7gd+xqHbLRc4pCZNqjvtK4gHFhQJB3Ae2GxuK6YcklTPUaY2b4w1k8nFvKdnNrGnOWkIOTjp6j+qQ2U8MmQoaULO53P9VJcYvj8gNNjDYGFKT5D6VZ/wAMnxFO6y+0n4T5VWtbA0kLhJ+3L3rJsrMhPCg8RwTjD9d0URSVnG4FaJd0MklOXjsWqKeU/9k=",
  lindt:"data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/wAARCAAoACgDASIAAhEBAxEB/8QAGgAAAgMBAQAAAAAAAAAAAAAAAAMEBQYHAv/EACsQAAICAQQBAwMEAwAAAAAAAAECAAMEERIhBTFBUWETFHGRscEiMoH/8QAGAEAAwEBAAAAAAAAAAAAAAAAAgMEAQX/xAAeEQACAgMAAwEAAAAAAAAAAAAAAQIRAxIhMVFBMf/aAAwDAQACEQMRAD8Av1WSmWYq5JZFZvILAcVpjAysDjI7U4fTFkBJNAT2RJcAVZaLhCRc0S7gkn6gf0Xyxjxlr5RW1EaKXbWzHmVmJBWAB0ZgAScFec8asOmnFhWe1wz8c8iXWZe+MFo1UFMWxiysAFbHvvI6n1NxuqGF1Q9xAOZ89dB3kl9pHPGbJvvzCxIE8yxrBN3MWFlqaBDPyAFQqDnfqJV3wB9Yg0sJa4JzNi2e7wn0a4fUfijjhXDOYr3ABwMEn3H5xPTJMj3Mjj9WlK7j6icHD9pjv8AJnVb7vqalRlhJbFenFJ/FtFjLhHkb7YBFB/JmqV0IHjKWHnkzWP71Sas3FLkBUHyb9ooo7rHQeYjfOqYrq9Rof08VQ/8Y6hxuJpodz7GVqpxkrC7Z/FNFFD/9k=",
  milka:"data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/wAARCAAoACgDASIAAhEBAxEB/8QAGgAAAgMBAQAAAAAAAAAAAAAAAAQBBQYHA//8QAMRAAAQMDAwIDBgcAAAAAAAAAAQIDBAAFERIhBhMxQVFhFCIyUoGRscHR4fDx/8QAGAEBAQEBAQAAAAAAAAAAAAAAAQACAwX/xAAcEQADAQADAQEAAAAAAAAAAAAAARECEiExUUH/2gAMAwEAAREDA0EAk6baFtTHFRraF4wkn9yRnrj0Hrg+lOuCt5cPSmFj6rjM2JlI88iCdyvfsR7VAuk52U24I5LqRxNtpbCiPNfCBuf89sVabjMiWJkJgRYTRJbaW4AUqz9yrqT2A9hQJpMBkqXC7PnqZxVzVcUz3GcLpR7Y+Msa7Iqws2VEcajW+UlKVgqcUkn1ORjt7fzRe52ZUaZEWthYjMx220ICQSlSCBnHXpir7cZSEWxEd9LikByQiU4lJBSE8YGnz6+mRnqKS63DtzHMXJfksOOI5LgPJAUFjuN8fdEU1JRuLDqLqXnTWqHiQtqOv2RI+M//Z",
  toddy:"data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/wAARCAAoACgDASIAAhEBAxEB/8QAGQAAAgMBAAAAAAAAAAAAAAAAAAQCAwYF/8QAMhAAAQMDAwIFAQcFAAAAAAAAAQIDBAURITESBhNBUWETFCIjMoFCkqGxFkNicqL/8QAGQEBAAMBAQAAAAAAAAAAAAAAAQACAwQF/8QAIBEAAgICAgMBAAAAAAAAAAAAAAECEQMhMUESUWH/2gAMAwEAAREDA0EAkQpDjjyuHcStKEkFYIVjYd/Qbt37VXuF5X8Q0RFiK5FyVb9z6HBPbB7/AK1ZlpSFp/iYc68g5xjnjHQjpWOZpuJJiOMdgpLiVJWtS8lJGx3FNGtlvhqBQh4dBUlIJJyME/HY03WhuBOsqL0zyQoXCbKHo5Q8PcOBSjkbeufQ0ssqMUq5BWMJAP6RqiSFpk5mJb25V4JbKyFPgnGSe/v25pe60u4fJjHJcv4jniuPJlPEoIy2G9+VTLO7yFqnQn2nml65T3GwkjGyjt7YP2qU7Jz8tKHGXfkkJIUEhZV17HPTb1qqLbqzJoVIccdUl1RA5JKE5Ow/PsKrqjRWjVclSSxFc+L8SZcVKUBqLiR1OO47VKb//Z",
  oreo:"data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/wAARCAAoACgDASIAAhEBAxEB/8QAGgAAAgMBAQAAAAAAAAAAAAAAAAUBBAYCA//8QAMhAAAgIBAwMCBAQFBQAAAAAAAQIDBAURITESBkEiMlFhEzNxkaEUIzRCgZKiocHw/8QAGQEBAAMBAQAAAAAAAAAAAAAAAQIGBAUa/8QAIBEAAgIBBAMBAAAAAAAAAAAAAAECEQMEEiExQlH/2gAMAwEAAREDA0EAbJ6h6j0nQqS/8h8NfbFXv3lsYtbr1H47E01f2NJcqyjD7dOdGd6XmHtrWS9K0/1y7Gk0q3BbTi5xE4qeUk0ck+aXFbfR9j7B9h19R1SnYoaJJUaUt6oXFqbVeK8KZqvZ+3z1O3r5bLNqblzl8s3eKhHHhH5FWi1T1KXMt3spLK2iVuFLTNXwmKV1HHLyywktJxXCeMJzSfDqN7TP8ATXQZ1q3Mq6Hd5W41RuTbljlW2lKXdJbLDST4PzFe+7qN9fRxaqCsqEYYi+MPCi+q8vHD/Pz9cSJauEALRJuZwlGQqCXLJWuWMIjpfatj3J0qSqRY0mpSjMCEXllhbkXJuenFJJN8JjOhgpW7NxWJWbdiyoQr1k5ze1Fpx2wm27Jb5JJtRRQZFUg6kMxaJmZABNuTmb+1KIVq1B//Z",
};

const BRANDS = [
  {id:'topline',lbl:'TOPLINE',good:0,pts:15},
  {id:'beldent',lbl:'BELDENT',good:1,pts:20},
  {id:'bc',lbl:'BC',good:0,pts:15},
  {id:'tang',lbl:'TANG',good:1,pts:20},
  {id:'rex',lbl:'REX',good:0,pts:15},
  {id:'clubsocial',lbl:'CLUB SOCIAL',good:1,pts:25},
  {id:'cofler',lbl:'COFLER',good:0,pts:15},
  {id:'shot',lbl:'SHOT',good:1,pts:20},
  {id:'lindt',lbl:'LINDT',good:0,pts:15},
  {id:'milka',lbl:'MILKA',good:1,pts:20},
  {id:'toddy',lbl:'TODDY',good:0,pts:15},
  {id:'oreo',lbl:'OREO',good:1,pts:25},
];
const GOOD = BRANDS.filter(b=>b.good===1);
const BAD  = BRANDS.filter(b=>b.good===0);

function shuf(a){const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}
function rnd(arr){return arr[Math.floor(Math.random()*arr.length)];}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}

// ── Storage helpers (ranking compartido) ──
async function storageGet(key){
  try{const r=await window.storage.get(key,true);return r?JSON.parse(r.value):null;}catch{return null;}
}
async function storageSet(key,val){
  try{await window.storage.set(key,JSON.stringify(val),true);}catch{}
}

async function loadRK(game){
  const data=await storageGet('BMR_rank_'+game);
  return Array.isArray(data)?data:[];
}
async function saveRK(game,name,sc){
  if(!name||!name.trim())return;
  const n=name.trim();
  let list=await loadRK(game);
  const idx=list.findIndex(e=>e.name.trim().toLowerCase()===n.toLowerCase());
  if(idx>=0){list[idx].plays=(list[idx].plays||1)+1;if(sc>list[idx].score)list[idx].score=sc;}
  else{list.push({name:n,score:sc,plays:1});}
  list.sort((a,b)=>b.score-a.score);
  list=list.slice(0,50);
  await storageSet('BMR_rank_'+game,list);
}
async function delRK(game,name){
  const n=name.trim().toLowerCase();
  let list=await loadRK(game);
  list=list.filter(e=>e.name.trim().toLowerCase()!==n);
  await storageSet('BMR_rank_'+game,list);
}

// ── ESTILOS ──
const S = {
  body:{fontFamily:"'Nunito',sans-serif",background:'linear-gradient(160deg,#0f1c36,#1a2a4a)',minHeight:'100vh',display:'flex',flexDirection:'column',alignItems:'center',padding:'8px',overflowX:'hidden',color:'#fff'},
  logo:{fontFamily:"'Bangers',cursive",fontSize:'clamp(4rem,14vw,8rem)',background:'linear-gradient(135deg,#ffd700,#ff6b35,#e63946)',WebkitBackgroundClip:'text',backgroundClip:'text',color:'transparent',letterSpacing:'14px',marginTop:'8px'},
  logoSub:{fontFamily:"'Bangers',cursive",fontSize:'clamp(.8rem,3vw,1.3rem)',color:'rgba(255,255,255,.5)',letterSpacing:'8px',marginBottom:'10px'},
  nameInp:{width:'100%',padding:'11px 20px',borderRadius:'50px',border:'3px solid #ffd700',background:'rgba(255,255,255,.1)',color:'#fff',fontFamily:"'Bangers',cursive",fontSize:'1.4rem',letterSpacing:'4px',textAlign:'center',outline:'none'},
  gbtn:{display:'flex',flexDirection:'column',alignItems:'center',gap:'6px',padding:'14px 20px',borderRadius:'16px',border:'3px solid',fontFamily:"'Bangers',cursive",cursor:'pointer',minWidth:'145px',background:'transparent',color:'#fff',transition:'transform .15s'},
  rankTitle:{fontFamily:"'Bangers',cursive",fontSize:'1.5rem',color:'#ffd700',letterSpacing:'4px',textAlign:'center',textShadow:'2px 2px 0 rgba(0,0,0,.5)',marginBottom:'4px'},
  rankTable:{width:'100%',borderCollapse:'collapse',background:'rgba(0,0,0,.4)',borderRadius:'12px',overflow:'hidden',border:'2px solid rgba(255,215,0,.25)'},
  endBanner:{position:'fixed',inset:0,background:'rgba(0,0,0,.85)',display:'flex',alignItems:'center',justifyContent:'center',flexDirection:'column',gap:'12px',padding:'24px',zIndex:2000},
  hud:{display:'flex',justifyContent:'space-between',alignItems:'center',width:'100%',maxWidth:'980px',padding:'5px 10px',flexWrap:'wrap',gap:'5px'},
  hbScore:{background:'rgba(0,200,100,.1)',border:'2px solid rgba(0,200,100,.35)',color:'#00ff88',borderRadius:'10px',padding:'4px 12px',fontWeight:900,fontSize:'.88rem'},
  hbTime:{background:'rgba(255,215,0,.1)',border:'2px solid rgba(255,215,0,.35)',color:'#ffd700',borderRadius:'10px',padding:'4px 12px',fontWeight:900,fontSize:'.88rem'},
  hbPlayer:{background:'rgba(255,107,53,.1)',border:'2px solid rgba(255,107,53,.3)',borderRadius:'10px',padding:'4px 12px',color:'#ff9966',fontSize:'.85rem',fontWeight:900},
};

export default function BMRGame(){
  const [screen,setScreen]=useState('menu'); // menu|gondola|atrapar
  const [playerName,setPlayerName]=useState('');
  const [score,setScore]=useState(0);
  const [goodC,setGoodC]=useState(0);
  const [badC,setBadC]=useState(0);
  const [timeLeft,setTimeLeft]=useState(22);
  const [active,setActive]=useState(false);
  const [endOpen,setEndOpen]=useState(false);
  const [isRecord,setIsRecord]=useState(false);
  const [rkG,setRkG]=useState([]);
  const [rkA,setRkA]=useState([]);
  const [rkLoading,setRkLoading]=useState(true);
  const [curGame,setCurGame]=useState(0);
  const [gondShelves,setGondShelves]=useState([[],[],[]]); // 3 filas de productos
  const [scrollOff,setScrollOff]=useState(0);
  const [feedback,setFeedback]=useState({msg:'',good:true,vis:false});
  const [floats,setFloats]=useState([]);
  // atrapar
  const [falling,setFalling]=useState([]);
  const [bagX,setBagX]=useState(180);
  // admin
  const [adminOpen,setAdminOpen]=useState(false);
  const [adminStep,setAdminStep]=useState('login'); // login|panel
  const [adminPw,setAdminPw]=useState('');
  const [adminErr,setAdminErr]=useState(false);

  const scoreRef=useRef(0);
  const goodRef=useRef(0);
  const badRef=useRef(0);
  const timerRef=useRef(null);
  const scrollRef=useRef(null);
  const spawnRef=useRef(null);
  const catchRef=useRef(null);
  const bagXRef=useRef(180);
  const bagDragRef=useRef({dragging:false,offX:0});
  const arenaRef=useRef(null);
  const bagRef=useRef(null);
  const activeRef=useRef(false);
  const fallingRef=useRef([]);

  const APWD='040411maf';
  const BAG_W=76,BAG_SPD=7;

  // ── Cargar rankings al iniciar ──
  useEffect(()=>{
    refreshRK();
    // Fuente
    const link=document.createElement('link');
    link.rel='stylesheet';
    link.href='https://fonts.googleapis.com/css2?family=Bangers&family=Nunito:wght@700;900&display=swap';
    document.head.appendChild(link);
  },[]);

  async function refreshRK(){
    setRkLoading(true);
    const [g,a]=await Promise.all([loadRK('gondola'),loadRK('atrapar')]);
    setRkG(g);setRkA(a);
    setRkLoading(false);
  }

  // ── Timer ──
  function startTimer(onEnd){
    clearInterval(timerRef.current);
    let t=22;setTimeLeft(22);
    timerRef.current=setInterval(()=>{
      t-=0.1;
      if(t<=0){t=0;setTimeLeft(0);clearInterval(timerRef.current);onEnd();}
      else setTimeLeft(t);
    },100);
  }

  // ── Score helpers ──
  function applyHit(brand,mult,cx,cy){
    if(brand.good===1){
      const gain=brand.pts*mult;
      scoreRef.current=Math.max(0,scoreRef.current+gain);
      goodRef.current++;
      setScore(scoreRef.current);setGoodC(goodRef.current);
      showFeedback(mult===2?'¡×2 DOBLE!':'¡BIEN!',true);
      addFloat(cx,cy,(mult===2?'🌟+':'+')+(mult===2?gain+'×2':gain),true);
    }else{
      const lose=brand.pts*mult;
      scoreRef.current=Math.max(0,scoreRef.current-lose);
      badRef.current++;
      setScore(scoreRef.current);setBadC(badRef.current);
      showFeedback(mult===2?'¡×2 PENALIDAD!':'¡ERROR!',false);
      addFloat(cx,cy,(mult===2?'💀-':'-')+(mult===2?lose+'×2':lose),false);
    }
  }
  function showFeedback(msg,good){setFeedback({msg,good,vis:true});setTimeout(()=>setFeedback(f=>({...f,vis:false})),750);}
  function addFloat(x,y,txt,good){
    const id=Date.now()+Math.random();
    setFloats(f=>[...f,{id,x,y,txt,good}]);
    setTimeout(()=>setFloats(f=>f.filter(ff=>ff.id!==id)),950);
  }

  // ── Game Over ──
  async function onTimeUp(){
    activeRef.current=false;setActive(false);
    clearInterval(timerRef.current);
    stopScrollRAF();stopCatch();stopSpawn();
    const game=curGame===1?'gondola':'atrapar';
    const list=await loadRK(game);
    const isRec=!list.length||scoreRef.current>=(list[0]||{score:-1}).score;
    setIsRecord(isRec);
    await saveRK(game,playerName,scoreRef.current);
    await refreshRK();
    setEndOpen(true);
  }

  // ══ GÓNDOLA ══
  function buildShelves(){
    const SLOTS=[13,14,13];
    const total=SLOTS.reduce((a,b)=>a+b,0);
    let pool=[];
    BRANDS.forEach(b=>{const c=4+Math.floor(Math.random()*4);for(let i=0;i<c;i++)pool.push(b);});
    pool=shuf(pool).slice(0,total);
    while(pool.length<total)pool.push(rnd(BRANDS));
    pool=shuf(pool);
    let idx=0;
    const rows=SLOTS.map(slots=>{
      const sA=pool.slice(idx,idx+slots);
      const sB=shuf([...BRANDS,...BRANDS]).slice(0,slots);
      const sC=shuf([...BRANDS,...BRANDS]).slice(0,slots);
      const merged=[...sA,...sB,...sC].map(b=>{
        const has2x=Math.random()<0.18;
        return{...b,has2x,mult:has2x?2:1,key:Math.random().toString(36).slice(2)};
      });
      idx+=slots;
      return merged;
    });
    setGondShelves(rows);
  }

  function startGondola(){
    scoreRef.current=0;goodRef.current=0;badRef.current=0;
    setScore(0);setGoodC(0);setBadC(0);setEndOpen(false);
    buildShelves();
    activeRef.current=true;setActive(true);
    startScrollRAF();
    startTimer(onTimeUp);
  }

  // Scroll góndola
  const scrollOffRef=useRef(0);
  function startScrollRAF(){
    stopScrollRAF();
    function tick(){
      scrollOffRef.current+=2.2;
      const inner=document.getElementById('ri0');
      if(inner){
        const third=inner.scrollWidth/3;
        if(scrollOffRef.current>=third)scrollOffRef.current-=third;
        [0,1,2].forEach(ri=>{
          const el=document.getElementById('ri'+ri);
          if(el)el.style.transform='translateX(-'+scrollOffRef.current+'px)';
        });
      }
      scrollRef.current=requestAnimationFrame(tick);
    }
    scrollRef.current=requestAnimationFrame(tick);
  }
  function stopScrollRAF(){if(scrollRef.current){cancelAnimationFrame(scrollRef.current);scrollRef.current=null;}}

  function onProdClick(e,brand,mult){
    if(!activeRef.current)return;
    const rect=e.currentTarget.getBoundingClientRect();
    const cx=rect.left+rect.width/2;const cy=rect.top+rect.height/2;
    applyHit(brand,mult,cx,cy);
  }

  // ══ ATRAPAR ══
  function startAtrapar(){
    scoreRef.current=0;goodRef.current=0;badRef.current=0;
    setScore(0);setGoodC(0);setBadC(0);setEndOpen(false);
    fallingRef.current=[];setFalling([]);
    const aw=(arenaRef.current?.offsetWidth||360);
    bagXRef.current=aw/2-BAG_W/2;setBagX(bagXRef.current);
    activeRef.current=true;setActive(true);
    stopSpawn();stopCatch();
    spawnRef.current=setInterval(spawnFP,850);
    catchRef.current=requestAnimationFrame(catchLoop);
    startTimer(onTimeUp);
  }
  function stopSpawn(){clearInterval(spawnRef.current);spawnRef.current=null;}
  function stopCatch(){if(catchRef.current){cancelAnimationFrame(catchRef.current);catchRef.current=null;}fallingRef.current=[];}

  function spawnFP(){
    if(!activeRef.current)return;
    const arena=arenaRef.current;if(!arena)return;
    const aw=arena.offsetWidth||360;
    const pool=Math.random()<0.5?GOOD:BAD;
    const b=rnd(pool);
    const has2x=Math.random()<0.17;
    const mult=has2x?2:1;
    const arenaH=arena.offsetHeight||310;
    const fallDist=arenaH-90;
    const dur=1600+Math.random()*700;
    const startX=Math.random()*(aw-76);
    const id=Date.now()+Math.random();
    const item={id,b,mult,caught:false,start:performance.now(),dur,startX,fallDist,top:0};
    fallingRef.current=[...fallingRef.current,item];
    setFalling([...fallingRef.current]);
  }

  function catchLoop(){
    if(!activeRef.current){catchRef.current=null;return;}
    const arena=arenaRef.current;const bag=bagRef.current;
    if(!arena||!bag){catchRef.current=requestAnimationFrame(catchLoop);return;}
    const arenaRect=arena.getBoundingClientRect();
    const bagRect=bag.getBoundingClientRect();
    const now=performance.now();
    let changed=false;
    const next=[];
    for(const item of fallingRef.current){
      if(item.caught){continue;}
      const t=Math.min((now-item.start)/item.dur,1);
      const cy2=t*item.fallDist;
      const iLeft=arenaRect.left+item.startX;
      const iTop=arenaRect.top+cy2;
      const iRight=iLeft+76;const iBot=iTop+98;
      if(iBot>=bagRect.top&&iTop<=bagRect.bottom&&iRight>=bagRect.left&&iLeft<=bagRect.right){
        const cx=(bagRect.left+bagRect.right)/2;
        applyHit(item.b,item.mult,cx,bagRect.top+10);
        changed=true;
      }else if(t>=1){
        changed=true;
      }else{
        next.push({...item,top:cy2});
      }
    }
    if(changed){fallingRef.current=next;setFalling([...next]);}
    catchRef.current=requestAnimationFrame(catchLoop);
  }

  // Drag bolsa
  function onBagMouseDown(e){
    e.preventDefault();
    const arena=arenaRef.current;if(!arena)return;
    const ar=arena.getBoundingClientRect();
    const cx=e.touches?e.touches[0].clientX:e.clientX;
    bagDragRef.current={dragging:true,offX:cx-ar.left-bagXRef.current};
    document.addEventListener('mousemove',onBagMouseMove);
    document.addEventListener('mouseup',onBagMouseUp);
    document.addEventListener('touchmove',onBagTouchMove,{passive:false});
    document.addEventListener('touchend',onBagMouseUp);
  }
  function onBagMouseMove(e){
    if(!bagDragRef.current.dragging)return;
    const arena=arenaRef.current;if(!arena)return;
    const ar=arena.getBoundingClientRect();
    const cx=e.clientX;
    const newX=Math.max(0,Math.min(cx-ar.left-bagDragRef.current.offX,ar.width-BAG_W));
    bagXRef.current=newX;setBagX(newX);
  }
  function onBagTouchMove(e){
    e.preventDefault();
    const arena=arenaRef.current;if(!arena)return;
    const ar=arena.getBoundingClientRect();
    const cx=e.touches[0].clientX;
    const newX=Math.max(0,Math.min(cx-ar.left-bagDragRef.current.offX,ar.width-BAG_W));
    bagXRef.current=newX;setBagX(newX);
  }
  function onBagMouseUp(){
    bagDragRef.current.dragging=false;
    document.removeEventListener('mousemove',onBagMouseMove);
    document.removeEventListener('mouseup',onBagMouseUp);
    document.removeEventListener('touchmove',onBagTouchMove);
    document.removeEventListener('touchend',onBagMouseUp);
  }

  function onArenaTap(e){
    const arena=arenaRef.current;if(!arena)return;
    const ar=arena.getBoundingClientRect();
    const cx=(e.touches?e.touches[0]:e).clientX;
    const newX=Math.max(0,Math.min(cx-ar.left-BAG_W/2,ar.width-BAG_W));
    bagXRef.current=newX;setBagX(newX);
    bagDragRef.current={dragging:true,offX:BAG_W/2};
  }

  function playGame(n){
    const nm=playerName.trim();if(!nm)return;
    setCurGame(n);
    setScreen(n===1?'gondola':'atrapar');
    if(n===1)setTimeout(startGondola,50);
    else setTimeout(startAtrapar,50);
  }

  function goMenu(){
    activeRef.current=false;setActive(false);
    clearInterval(timerRef.current);
    stopScrollRAF();stopCatch();stopSpawn();
    setEndOpen(false);setScreen('menu');refreshRK();
  }

  function restart(){
    setEndOpen(false);
    if(curGame===1)setTimeout(startGondola,50);
    else setTimeout(startAtrapar,50);
  }

  // ── RENDER ──

  // Tabla ranking
  function RankTable({list,id,playerName,loading}){
    const med=['🥇','🥈','🥉'];
    const cls=['gold','silver','bronze'];
    const colors={'gold':'#ffd700','silver':'#c0c0c0','bronze':'#cd7f32'};
    return(
      <table style={S.rankTable}>
        <thead>
          <tr style={{background:'linear-gradient(135deg,rgba(230,57,70,.7),rgba(193,18,31,.7))'}}>
            <th style={{color:'#ffd700',fontFamily:"'Bangers',cursive",fontSize:'.95rem',letterSpacing:'2px',padding:'8px 10px',textAlign:'left',width:'36px'}}>#</th>
            <th style={{color:'#ffd700',fontFamily:"'Bangers',cursive",fontSize:'.95rem',letterSpacing:'2px',padding:'8px 10px',textAlign:'left'}}>JUGADOR</th>
            <th style={{color:'#ffd700',fontFamily:"'Bangers',cursive",fontSize:'.95rem',letterSpacing:'2px',padding:'8px 10px',textAlign:'center'}}>PARTIDAS</th>
            <th style={{color:'#ffd700',fontFamily:"'Bangers',cursive",fontSize:'.95rem',letterSpacing:'2px',padding:'8px 10px',textAlign:'right'}}>PUNTOS</th>
          </tr>
        </thead>
        <tbody>
          {loading?(<tr><td colSpan={4} style={{color:'rgba(255,215,0,.4)',fontStyle:'italic',textAlign:'center',padding:'16px',fontSize:'.88rem'}}>⏳ Cargando ranking...</td></tr>)
           :list.length===0?(<tr><td colSpan={4} style={{color:'rgba(255,255,255,.32)',fontStyle:'italic',textAlign:'center',padding:'16px',fontSize:'.88rem'}}>¡Sé el primero! 🎮</td></tr>)
           :list.map((e,i)=>{
            const isMe=playerName&&e.name.trim().toLowerCase()===playerName.trim().toLowerCase();
            return(
              <tr key={i} style={{background:isMe?'rgba(255,107,53,.12)':i%2===0?'rgba(255,255,255,.03)':'transparent'}}>
                <td style={{color:i<3?colors[cls[i]]:'#fff',fontFamily:"'Bangers',cursive",fontSize:'1.1rem',padding:'7px 10px'}}>{i<3?med[i]:i+1}</td>
                <td style={{color:isMe?'#ff9966':'#fff',fontWeight:700,fontSize:'.88rem',padding:'7px 10px'}}>{esc(e.name)}</td>
                <td style={{color:'#aaa',textAlign:'center',fontSize:'.88rem',padding:'7px 10px'}}>{e.plays||1}</td>
                <td style={{fontFamily:"'Bangers',cursive",fontSize:'1.05rem',color:'#ffd700',textAlign:'right',padding:'7px 10px'}}>{e.score.toLocaleString()}</td>
              </tr>
            );
           })}
        </tbody>
      </table>
    );
  }

  const pct=Math.max(0,(timeLeft/22)*100);
  const urgent=timeLeft<=6;

  return(
    <div style={S.body}>
      {/* Luces arriba */}
      <div style={{position:'fixed',top:0,left:0,right:0,height:'22px',zIndex:9999,pointerEvents:'none',background:'repeating-linear-gradient(90deg,#111 0,#111 30px,#e63946 30px,#e63946 32px,#111 32px,#111 52px,#ffd700 52px,#ffd700 54px,#111 54px)',animation:'flick 2s infinite'}}/>
      
      <style>{`
        @keyframes flick{0%,100%{opacity:1;}50%{opacity:.8;}}
        @keyframes glow{0%,100%{filter:drop-shadow(0 0 25px rgba(255,215,0,.5));}50%{filter:drop-shadow(0 0 55px rgba(255,215,0,.9));}}
        @keyframes boing{0%,100%{transform:translateY(0)rotate(-5deg);}50%{transform:translateY(-10px)rotate(5deg);}}
        @keyframes popIn{0%{transform:scale(.5);}60%{transform:scale(1.1);}100%{transform:scale(1);}}
        @keyframes fbg{0%{opacity:0;transform:scale(.5)rotate(-5deg);}30%{opacity:1;transform:scale(1.25)rotate(2deg);}70%{opacity:1;transform:scale(1);}100%{opacity:0;transform:scale(.9)translateY(-28px);}}
        @keyframes fbb{0%{opacity:0;transform:scale(.5);}30%{opacity:1;transform:scale(1.1);}70%{opacity:1;}100%{opacity:0;transform:translateY(18px);}}
        @keyframes fup{0%{opacity:1;transform:translateY(0)scale(1);}100%{opacity:0;transform:translateY(-65px)scale(.6);}}
        .prod:hover{transform:translateY(-8px)scale(1.08);}
        .prod:active{transform:scale(.97);}
        .gbtn:hover{transform:translateY(-4px);}
        input:focus{border-color:#ff6b35!important;box-shadow:0 0 24px rgba(255,107,53,.35);}
      `}</style>

      {/* MENÚ */}
      {screen==='menu'&&(
        <div style={{padding:'30px 12px 40px',width:'100%',display:'flex',flexDirection:'column',alignItems:'center',marginTop:'22px'}}>
          {/* Admin gear */}
          <div onClick={()=>{setAdminOpen(true);setAdminStep('login');setAdminPw('');setAdminErr(false);}}
               style={{position:'fixed',top:'26px',right:'12px',zIndex:9990,width:'42px',height:'42px',borderRadius:'50%',background:'rgba(255,255,255,.1)',border:'2px solid rgba(255,255,255,.2)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.3rem',cursor:'pointer'}}>⚙️</div>
          
          <div style={{fontSize:'2.5rem',animation:'boing .9s ease-in-out infinite',marginBottom:'4px'}}>🛒</div>
          <div style={{...S.logo,animation:'glow 2.5s ease-in-out infinite'}}>BMR</div>
          <div style={S.logoSub}>SUPERMERCADOS</div>

          <div style={{display:'flex',gap:'8px',marginBottom:'10px',flexWrap:'wrap',justifyContent:'center'}}>
            <div style={{display:'flex',alignItems:'center',gap:'5px',borderRadius:'20px',padding:'5px 13px',fontFamily:"'Bangers',cursive",fontSize:'.88rem',letterSpacing:'1.5px',background:'rgba(0,200,100,.12)',border:'2px solid #00c864',color:'#00ff88'}}>✅ BELDENT · TANG · CLUB SOCIAL · SHOT · MILKA · OREO</div>
            <div style={{display:'flex',alignItems:'center',gap:'5px',borderRadius:'20px',padding:'5px 13px',fontFamily:"'Bangers',cursive",fontSize:'.88rem',letterSpacing:'1.5px',background:'rgba(230,57,70,.12)',border:'2px solid #e63946',color:'#ff6b6b'}}>❌ TOPLINE · BC · REX · COFLER · LINDT · TODDY</div>
          </div>

          <div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:'8px',width:'100%',maxWidth:'400px',marginBottom:'14px'}}>
            <div style={{fontFamily:"'Bangers',cursive",fontSize:'1.25rem',color:'#ffd700',letterSpacing:'3px'}}>👤 TU NOMBRE</div>
            <input style={S.nameInp} type="text" maxLength={20} placeholder="Escribí tu nombre..." value={playerName} onChange={e=>setPlayerName(e.target.value)}/>
          </div>

          <div style={{display:'flex',gap:'12px',flexWrap:'wrap',justifyContent:'center',marginBottom:'16px'}}>
            <button style={{...S.gbtn,borderColor:'#e63946',boxShadow:'0 0 18px rgba(230,57,70,.25)'}} onClick={()=>playGame(1)}>
              <span style={{fontSize:'2.2rem'}}>🛒</span>
              <span style={{fontSize:'1.2rem',letterSpacing:'3px'}}>GÓNDOLA</span>
              <span style={{fontSize:'.7rem',fontWeight:700,letterSpacing:'1px',color:'rgba(255,255,255,.65)'}}>CLICKEÁ LOS BUENOS<br/>EN LA GÓNDOLA MÓVIL</span>
            </button>
            <button style={{...S.gbtn,borderColor:'#00aaff',boxShadow:'0 0 18px rgba(0,170,255,.25)'}} onClick={()=>playGame(2)}>
              <span style={{fontSize:'2.2rem'}}>🎯</span>
              <span style={{fontSize:'1.2rem',letterSpacing:'3px'}}>ATRAPAR</span>
              <span style={{fontSize:'.7rem',fontWeight:700,letterSpacing:'1px',color:'rgba(255,255,255,.65)'}}>AGARRÁ LOS BUENOS<br/>CON LA BOLSA BMR</span>
            </button>
          </div>

          {/* Rankings */}
          <div style={{width:'100%',maxWidth:'540px'}}>
            <button onClick={refreshRK} style={{display:'block',margin:'0 auto 8px',padding:'4px 18px',borderRadius:'20px',background:'rgba(255,255,255,.08)',border:'1px solid rgba(255,255,255,.2)',color:'rgba(255,255,255,.5)',fontFamily:"'Bangers',cursive",fontSize:'.85rem',letterSpacing:'2px',cursor:'pointer'}}>🔄 ACTUALIZAR RANKING</button>
            
            <div style={{background:'rgba(0,200,255,.05)',border:'1px solid rgba(0,200,255,.2)',borderRadius:'8px',padding:'5px 10px',marginBottom:'8px',textAlign:'center',color:'rgba(0,200,255,.7)',fontSize:'.75rem'}}>
              🌐 Ranking compartido — cualquier jugador que juegue aparece aquí
            </div>

            <div style={{marginBottom:'20px'}}>
              <div style={S.rankTitle}>🛒 RANKING GÓNDOLA</div>
              {playerName&&(()=>{const me=rkG.find(e=>e.name.trim().toLowerCase()===playerName.trim().toLowerCase());if(!me)return null;const pos=rkG.indexOf(me)+1;const med=pos===1?'🥇':pos===2?'🥈':pos===3?'🥉':'#'+pos;return<div style={{fontFamily:"'Bangers',cursive",fontSize:'.95rem',letterSpacing:'2px',textAlign:'center',color:'#ff9966',minHeight:'20px',marginBottom:'6px'}}>👤 {playerName.toUpperCase()} · {med} · {me.score.toLocaleString()} PTS</div>})()}
              <RankTable list={rkG} playerName={playerName} loading={rkLoading}/>
            </div>
            <div>
              <div style={S.rankTitle}>🎯 RANKING ATRAPAR</div>
              {playerName&&(()=>{const me=rkA.find(e=>e.name.trim().toLowerCase()===playerName.trim().toLowerCase());if(!me)return null;const pos=rkA.indexOf(me)+1;const med=pos===1?'🥇':pos===2?'🥈':pos===3?'🥉':'#'+pos;return<div style={{fontFamily:"'Bangers',cursive",fontSize:'.95rem',letterSpacing:'2px',textAlign:'center',color:'#ff9966',minHeight:'20px',marginBottom:'6px'}}>👤 {playerName.toUpperCase()} · {med} · {me.score.toLocaleString()} PTS</div>})()}
              <RankTable list={rkA} playerName={playerName} loading={rkLoading}/>
            </div>
          </div>
        </div>
      )}

      {/* GÓNDOLA */}
      {screen==='gondola'&&(
        <div style={{width:'100%',display:'flex',flexDirection:'column',alignItems:'center',marginTop:'22px'}}>
          <div style={{width:'100%',maxWidth:'980px',height:'24px',background:'repeating-linear-gradient(90deg,#ccc 0,#ccc 56px,#aaa 56px,#aaa 58px)',borderRadius:'4px 4px 0 0',boxShadow:'0 4px 12px rgba(0,0,0,.5)'}}/>
          <div style={S.hud}>
            <div style={S.hbScore}>PUNTOS <span style={{fontFamily:"'Bangers',cursive",fontSize:'1.2rem',color:'#00ff88'}}>{score.toLocaleString()}</span></div>
            <div style={S.hbPlayer}>👤 {playerName.slice(0,14).toUpperCase()}</div>
            <div style={S.hbTime}>⏱ <span style={{fontFamily:"'Bangers',cursive",fontSize:'1.5rem',color:'#ffd700'}}>{Math.ceil(timeLeft)}s</span></div>
          </div>
          <div style={{width:'100%',maxWidth:'980px',height:'11px',background:'rgba(255,255,255,.12)',borderRadius:'6px',marginBottom:'5px',overflow:'hidden'}}>
            <div style={{height:'100%',borderRadius:'6px',width:pct+'%',background:urgent?'#e63946':'linear-gradient(90deg,#e63946,#ffd700,#00ff88)',transition:'width .1s linear',animation:urgent?'urgPulse .4s ease-in-out infinite':'none'}}/>
          </div>
          <style>{`@keyframes urgPulse{0%,100%{opacity:1;}50%{opacity:.5;}}`}</style>
          <div style={{display:'flex',gap:'5px',flexWrap:'wrap',justifyContent:'center',marginBottom:'5px',width:'100%',maxWidth:'980px'}}>
            <div style={{display:'flex',alignItems:'center',gap:'4px',borderRadius:'11px',padding:'3px 11px',fontFamily:"'Bangers',cursive",fontSize:'.82rem',letterSpacing:'1.5px',background:'rgba(0,200,100,.13)',border:'2px solid #00c864',color:'#00ff88'}}>✅ CLICKEÁ LOS BUENOS</div>
            <div style={{display:'flex',alignItems:'center',gap:'4px',borderRadius:'11px',padding:'3px 11px',fontFamily:"'Bangers',cursive",fontSize:'.82rem',letterSpacing:'1.5px',background:'rgba(230,57,70,.13)',border:'2px solid #e63946',color:'#ff6b6b'}}>❌ EVITÁ LOS MALOS</div>
            <div style={{display:'flex',alignItems:'center',gap:'4px',borderRadius:'11px',padding:'3px 11px',fontFamily:"'Bangers',cursive",fontSize:'.82rem',letterSpacing:'1.5px',background:'rgba(255,180,0,.11)',border:'2px solid #ffaa00',color:'#ffd700'}}>🌟 ×2 DOBLE</div>
          </div>
          <div style={{width:'100%',maxWidth:'980px',background:'linear-gradient(180deg,#d6dde5,#c0c8d2)',border:'4px solid #6e7a85',borderRadius:'6px',padding:'0 8px 10px',boxShadow:'0 8px 32px rgba(0,0,0,.6)'}}>
            <div style={{background:'linear-gradient(135deg,#e63946,#c1121f)',borderRadius:'0 0 10px 10px',textAlign:'center',padding:'5px 16px',margin:'0 -8px 8px -8px',borderBottom:'3px solid #900'}}>
              <span style={{fontFamily:"'Bangers',cursive",color:'#fff',fontSize:'1.35rem',letterSpacing:'6px',textShadow:'2px 2px 0 rgba(0,0,0,.4)'}}>🛒 BMR SUPERMERCADOS 🛒</span>
            </div>
            {gondShelves.map((row,ri)=>(
              <div key={ri} style={{marginBottom:'4px'}}>
                <div style={{position:'relative',minHeight:'118px',overflow:'hidden'}}>
                  <div id={'ri'+ri} style={{display:'flex',alignItems:'flex-end',gap:'4px',willChange:'transform',flexShrink:0,paddingTop:'3px'}}>
                    {row.map((b,j)=>(
                      <div key={b.key||j} className="prod" onClick={e=>onProdClick(e,b,b.mult)} style={{cursor:'pointer',display:'flex',flexDirection:'column',alignItems:'center',position:'relative',flexShrink:0,width:'88px',transition:'transform .12s',userSelect:'none'}}>
                        <div style={{width:'80px',height:'100px',display:'flex',alignItems:'center',justifyContent:'center',borderRadius:'6px',overflow:'hidden',background:'#fff',boxShadow:'2px 4px 12px rgba(0,0,0,.5)',border:'2px solid rgba(255,255,255,.7)',position:'relative'}}>
                          <img src={IMG[b.id]||''} alt={b.lbl} style={{width:'100%',height:'100%',objectFit:'contain',pointerEvents:'none',display:'block'}}/>
                          {b.has2x&&<div style={{position:'absolute',top:'-5px',right:'-5px',width:'24px',height:'24px',borderRadius:'50%',border:'2px solid #fff',zIndex:5,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:"'Bangers',cursive",fontSize:'.62rem',color:'#fff',background:b.good?'radial-gradient(circle at 40% 35%,#ffe066,#ff6b00)':'radial-gradient(circle at 40% 35%,#ff4444,#990000)',boxShadow:b.good?'0 0 9px rgba(255,180,0,.8)':'0 0 9px rgba(255,50,50,.8)'}}>2X</div>}
                        </div>
                        <div style={{fontFamily:"'Bangers',cursive",fontSize:'.82rem',textAlign:'center',color:'#fff',textShadow:'1px 1px 0 #000',background:'rgba(0,0,0,.65)',borderRadius:'0 0 5px 5px',width:'80px',padding:'2px 3px',marginTop:'1px',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{b.has2x?b.lbl+' ×2':b.lbl}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{height:'14px',background:'linear-gradient(180deg,#e8d5a3,#c8a96e 55%,#a07830)',borderRadius:'3px',borderTop:'2px solid #f0e0b0',borderBottom:'3px solid #7a5a20',boxShadow:'0 4px 8px rgba(0,0,0,.35)'}}/>
              </div>
            ))}
          </div>
          <div style={{width:'100%',maxWidth:'980px',height:'14px',background:'repeating-linear-gradient(90deg,#e8e0d0 0,#e8e0d0 38px,#d9d0be 38px,#d9d0be 39px)',borderRadius:'0 0 4px 4px'}}/>
          {/* Feedback */}
          {feedback.vis&&<div style={{position:'fixed',inset:0,pointerEvents:'none',zIndex:999,display:'flex',alignItems:'center',justifyContent:'center'}}>
            <div style={{fontFamily:"'Bangers',cursive",fontSize:'3.8rem',letterSpacing:'4px',textShadow:'3px 3px 0 rgba(0,0,0,.5)',color:feedback.good?'#00ff88':'#ff4444',animation:feedback.good?'fbg .75s ease forwards':'fbb .75s ease forwards'}}>{feedback.msg}</div>
          </div>}
          {/* Floats */}
          {floats.map(f=>(
            <div key={f.id} style={{position:'fixed',left:f.x-20,top:f.y-30,fontFamily:"'Bangers',cursive",fontSize:'1.7rem',letterSpacing:'2px',color:f.good?'#00ff88':'#ff4444',pointerEvents:'none',zIndex:1100,animation:'fup .9s ease forwards',textShadow:'2px 2px 0 rgba(0,0,0,.5)'}}>{f.txt}</div>
          ))}
        </div>
      )}

      {/* ATRAPAR */}
      {screen==='atrapar'&&(
        <div style={{width:'100%',display:'flex',flexDirection:'column',alignItems:'center',marginTop:'22px'}}>
          <div style={{width:'100%',maxWidth:'980px',height:'24px',background:'repeating-linear-gradient(90deg,#ccc 0,#ccc 56px,#aaa 56px,#aaa 58px)',borderRadius:'4px 4px 0 0'}}/>
          <div style={S.hud}>
            <div style={S.hbScore}>PUNTOS <span style={{fontFamily:"'Bangers',cursive",fontSize:'1.2rem',color:'#00ff88'}}>{score.toLocaleString()}</span></div>
            <div style={S.hbPlayer}>👤 {playerName.slice(0,14).toUpperCase()}</div>
            <div style={S.hbTime}>⏱ <span style={{fontFamily:"'Bangers',cursive",fontSize:'1.5rem',color:'#ffd700'}}>{Math.ceil(timeLeft)}s</span></div>
          </div>
          <div style={{width:'100%',maxWidth:'980px',height:'11px',background:'rgba(255,255,255,.12)',borderRadius:'6px',marginBottom:'5px',overflow:'hidden'}}>
            <div style={{height:'100%',width:pct+'%',background:urgent?'#e63946':'linear-gradient(90deg,#e63946,#ffd700,#00ff88)',transition:'width .1s linear'}}/>
          </div>
          <div style={{display:'flex',gap:'5px',flexWrap:'wrap',justifyContent:'center',marginBottom:'5px'}}>
            <div style={{display:'flex',alignItems:'center',gap:'4px',borderRadius:'11px',padding:'3px 11px',fontFamily:"'Bangers',cursive",fontSize:'.82rem',letterSpacing:'1.5px',background:'rgba(0,200,100,.13)',border:'2px solid #00c864',color:'#00ff88'}}>✅ AGARRÁ LOS BUENOS</div>
            <div style={{display:'flex',alignItems:'center',gap:'4px',borderRadius:'11px',padding:'3px 11px',fontFamily:"'Bangers',cursive",fontSize:'.82rem',letterSpacing:'1.5px',background:'rgba(230,57,70,.13)',border:'2px solid #e63946',color:'#ff6b6b'}}>❌ EVITÁ LOS MALOS</div>
          </div>
          <div ref={arenaRef} onMouseDown={onArenaTap} onTouchStart={e=>{e.preventDefault();onArenaTap(e);}} style={{width:'100%',maxWidth:'980px',height:'340px',border:'4px solid #6e7a85',borderRadius:'6px',overflow:'hidden',background:'linear-gradient(180deg,#1a3a5a 0%,#0d2238 55%,#1a3010 100%)',position:'relative',touchAction:'none',cursor:'grab'}}>
            {/* Productos cayendo */}
            {falling.map(item=>(
              <div key={item.id} style={{position:'absolute',left:item.startX,top:item.top,display:'flex',flexDirection:'column',alignItems:'center',pointerEvents:'none',width:'76px'}}>
                <div style={{width:'72px',height:'90px',borderRadius:'7px',overflow:'hidden',background:'#fff',border:'2px solid rgba(255,255,255,.7)',boxShadow:'2px 4px 12px rgba(0,0,0,.55)',display:'flex',alignItems:'center',justifyContent:'center',position:'relative'}}>
                  <img src={IMG[item.b.id]||''} alt={item.b.lbl} style={{width:'100%',height:'100%',objectFit:'contain',display:'block'}}/>
                  {item.mult===2&&<div style={{position:'absolute',top:'-5px',right:'-5px',width:'20px',height:'20px',borderRadius:'50%',border:'2px solid #fff',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:"'Bangers',cursive",fontSize:'.55rem',color:'#fff',background:item.b.good?'radial-gradient(circle at 40% 35%,#ffe066,#ff6b00)':'radial-gradient(circle at 40% 35%,#ff4444,#990000)'}}>2X</div>}
                </div>
                <div style={{fontFamily:"'Bangers',cursive",fontSize:'.82rem',color:'#fff',textShadow:'1px 1px 0 #000',background:'rgba(0,0,0,.65)',borderRadius:'0 0 6px 6px',width:'72px',textAlign:'center',padding:'2px',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{item.b.lbl}{item.mult===2?' ×2':''}</div>
              </div>
            ))}
            {/* Bolsa */}
            <div ref={bagRef} onMouseDown={onBagMouseDown} onTouchStart={e=>{e.preventDefault();onBagMouseDown(e);}} style={{position:'absolute',bottom:'8px',left:bagX,width:'76px',height:'66px',cursor:'grab',touchAction:'none',zIndex:50,display:'flex',flexDirection:'column',alignItems:'center',userSelect:'none'}}>
              <div style={{width:'34px',height:'13px',border:'3px solid #1565C0',borderBottom:'none',borderRadius:'10px 10px 0 0',marginBottom:'-2px'}}/>
              <div style={{width:'70px',height:'52px',background:'linear-gradient(135deg,#2196F3,#1565C0)',borderRadius:'8px 8px 12px 12px',border:'3px solid #fff',boxShadow:'0 4px 14px rgba(0,0,0,.5)',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:"'Bangers',cursive",fontSize:'.88rem',color:'#fff',letterSpacing:'1px'}}>BMR</div>
            </div>
          </div>
          <div style={{width:'100%',maxWidth:'980px',textAlign:'center',padding:'5px 0 2px',color:'rgba(255,255,255,.38)',fontSize:'.78rem',fontWeight:700,letterSpacing:'2px'}}>👆 ARRASTRÁ LA BOLSA · TAMBIÉN ← → TECLADO</div>
          <div style={{width:'100%',maxWidth:'980px',height:'8px',background:'repeating-linear-gradient(90deg,#5a8a3a 0,#5a8a3a 18px,#4a7a2a 18px,#4a7a2a 20px)',borderRadius:'0 0 4px 4px'}}/>
          {/* Feedback */}
          {feedback.vis&&<div style={{position:'fixed',inset:0,pointerEvents:'none',zIndex:999,display:'flex',alignItems:'center',justifyContent:'center'}}>
            <div style={{fontFamily:"'Bangers',cursive",fontSize:'3.8rem',letterSpacing:'4px',textShadow:'3px 3px 0 rgba(0,0,0,.5)',color:feedback.good?'#00ff88':'#ff4444'}}>{feedback.msg}</div>
          </div>}
          {floats.map(f=>(
            <div key={f.id} style={{position:'fixed',left:f.x-20,top:f.y-30,fontFamily:"'Bangers',cursive",fontSize:'1.7rem',letterSpacing:'2px',color:f.good?'#00ff88':'#ff4444',pointerEvents:'none',zIndex:1100,animation:'fup .9s ease forwards'}}>{f.txt}</div>
          ))}
        </div>
      )}

      {/* END BANNER */}
      {endOpen&&(
        <div style={S.endBanner}>
          <div style={{fontFamily:"'Bangers',cursive",fontSize:'clamp(1.8rem,6vw,3rem)',color:'#ffd700',letterSpacing:'5px',textShadow:'3px 3px 0 rgba(0,0,0,.5)',animation:'popIn .4s ease',textAlign:'center'}}>{isRecord?'🏆 ¡RÉCORD!':'⏰ ¡TIEMPO!'}</div>
          <div style={{fontFamily:"'Bangers',cursive",fontSize:'clamp(1.8rem,6vw,2.8rem)',color:'#00ff88',letterSpacing:'4px'}}>{score.toLocaleString()} PTS</div>
          <div style={{color:'rgba(255,255,255,.75)',fontSize:'1rem',fontWeight:700,textAlign:'center'}}>✅ {goodRef.current} correctos   ❌ {badRef.current} errores</div>
          <div style={{display:'flex',gap:'12px',flexWrap:'wrap',justifyContent:'center',marginTop:'6px'}}>
            <button onClick={restart} style={{padding:'11px 28px',borderRadius:'50px',border:'none',fontFamily:"'Bangers',cursive",fontSize:'1.2rem',letterSpacing:'3px',cursor:'pointer',background:'linear-gradient(135deg,#ff6b35,#f7931e)',color:'#fff',boxShadow:'0 4px 14px rgba(255,107,53,.45)'}}>🔄 DE NUEVO</button>
            <button onClick={goMenu} style={{padding:'11px 28px',borderRadius:'50px',fontFamily:"'Bangers',cursive",fontSize:'1.2rem',letterSpacing:'3px',cursor:'pointer',background:'rgba(255,255,255,.1)',color:'#fff',border:'2px solid rgba(255,255,255,.28)'}}>🏠 MENÚ</button>
          </div>
        </div>
      )}

      {/* PANEL ADMIN */}
      {adminOpen&&(
        <div style={{position:'fixed',inset:0,zIndex:8000,background:'rgba(0,0,0,.88)',display:'flex',alignItems:'center',justifyContent:'center',padding:'16px'}}>
          <div style={{background:'linear-gradient(160deg,#1a1a2e,#16213e)',border:'3px solid #ffd700',borderRadius:'18px',padding:'22px',width:'100%',maxWidth:'460px',maxHeight:'88vh',overflowY:'auto',boxShadow:'0 0 40px rgba(255,215,0,.18)'}}>
            <div style={{fontFamily:"'Bangers',cursive",fontSize:'1.9rem',color:'#ffd700',letterSpacing:'5px',textAlign:'center',marginBottom:'4px'}}>⚙️ ADMIN BMR</div>
            <div style={{color:'rgba(255,255,255,.45)',fontSize:'.82rem',textAlign:'center',letterSpacing:'2px',marginBottom:'14px'}}>{adminStep==='login'?'INGRESÁ LA CONTRASEÑA':'PANEL DE CONTROL'}</div>
            {adminStep==='login'&&(<>
              <input type="password" placeholder="Contraseña..." value={adminPw} onChange={e=>setAdminPw(e.target.value)} style={{width:'100%',padding:'10px 16px',borderRadius:'30px',border:'2px solid rgba(255,215,0,.35)',background:'rgba(255,255,255,.08)',color:'#fff',fontSize:'1rem',textAlign:'center',outline:'none',marginBottom:'8px'}}/>
              <button onClick={()=>{if(adminPw===APWD){setAdminStep('panel');refreshRK();}else{setAdminErr(true);setAdminPw('');}}} style={{width:'100%',padding:'9px',borderRadius:'30px',background:'linear-gradient(135deg,#e63946,#c1121f)',border:'2px solid #ffd700',color:'#fff',fontFamily:"'Bangers',cursive",fontSize:'1.2rem',letterSpacing:'3px',cursor:'pointer',marginBottom:'10px'}}>🔓 INGRESAR</button>
              {adminErr&&<div style={{color:'#ff6b6b',fontSize:'.83rem',textAlign:'center',marginBottom:'6px'}}>❌ Contraseña incorrecta</div>}
            </>)}
            {adminStep==='panel'&&(<>
              {['gondola','atrapar'].map(game=>(
                <div key={game}>
                  <div style={{fontFamily:"'Bangers',cursive",fontSize:'1rem',color:'#ffd700',letterSpacing:'2px',margin:'12px 0 6px',borderBottom:'1px solid rgba(255,215,0,.2)',paddingBottom:'3px'}}>{game==='gondola'?'🛒 GÓNDOLA':'🎯 ATRAPAR'}</div>
                  {(game==='gondola'?rkG:rkA).length===0
                    ?<div style={{color:'rgba(255,255,255,.3)',fontSize:'.82rem',padding:'6px'}}>Sin jugadores aún</div>
                    :(game==='gondola'?rkG:rkA).map((e,i)=>(
                    <div key={i} style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'7px 9px',borderRadius:'8px',marginBottom:'3px',background:'rgba(255,255,255,.04)',border:'1px solid rgba(255,255,255,.07)'}}>
                      <div>
                        <div style={{fontWeight:900,color:'#fff',fontSize:'.9rem'}}>{esc(e.name)}{e.plays>1?<span style={{color:'#888'}}> ({e.plays}x)</span>:''}</div>
                        <div style={{color:'#ffd700',fontSize:'.78rem',fontFamily:"'Bangers',cursive",letterSpacing:'1.5px'}}>{e.score.toLocaleString()} PTS</div>
                      </div>
                      <button onClick={async()=>{if(window.confirm('¿Eliminar a "'+e.name+'"?')){await delRK(game,e.name);await refreshRK();}}} style={{padding:'4px 10px',borderRadius:'16px',background:'rgba(230,57,70,.18)',border:'1px solid #e63946',color:'#ff6b6b',fontSize:'.75rem',fontWeight:700,cursor:'pointer'}}>🗑 ELIMINAR</button>
                    </div>
                  ))}
                </div>
              ))}
            </>)}
            <button onClick={()=>setAdminOpen(false)} style={{width:'100%',marginTop:'10px',padding:'8px',borderRadius:'30px',background:'rgba(255,255,255,.07)',border:'2px solid rgba(255,255,255,.18)',color:'rgba(255,255,255,.65)',fontFamily:"'Bangers',cursive",fontSize:'1.05rem',letterSpacing:'3px',cursor:'pointer'}}>✕ CERRAR</button>
          </div>
        </div>
      )}
    </div>
  );
}
