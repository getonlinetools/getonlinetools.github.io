import{c as y}from"./tool.BWId9B-1.js";const r=document.getElementById("loan-principal"),i=document.getElementById("loan-rate"),s=document.getElementById("loan-months"),a=document.getElementById("loan-band"),l=document.getElementById("loan-emi"),m=document.getElementById("loan-interest"),d=document.getElementById("loan-total"),c=document.getElementById("loan-schedule"),e=t=>t.toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2});let o="";function u(){const t=y(Number(r.value),Number(i.value),Number(s.value));if(!t.ok){a.classList.add("is-error"),l.textContent=t.error,m.textContent="-",d.textContent="-",c.innerHTML="",o=t.error;return}a.classList.remove("is-error"),l.textContent=e(t.monthlyPayment),m.textContent=e(t.totalInterest),d.textContent=e(t.totalPayment),o=`Monthly EMI: ${e(t.monthlyPayment)} | Total Interest: ${e(t.totalInterest)} | Total Payment: ${e(t.totalPayment)}`,c.innerHTML=t.schedule.slice(0,120).map(n=>`<tr>
          <td>${n.month}</td>
          <td>${e(n.payment)}</td>
          <td>${e(n.principal)}</td>
          <td>${e(n.interest)}</td>
          <td>${e(n.balance)}</td>
        </tr>`).join("")}u();[r,i,s].forEach(t=>t.addEventListener("input",u));document.getElementById("loan-copy").addEventListener("click",async()=>{await navigator.clipboard.writeText(o)});
