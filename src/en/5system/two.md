# Call back
### Please fill in the callback address in the corresponding function
![encallback](/encallback.png)
|Name|Content|
|---|---|
|Content Type|text/plain|
| Payout Inquiry| Ex:http://mokiki-service/mock/test/inquiry|
| Payout Payout|Ex:http://mokiki-service/mock/test/payout|
|Payout Queue Payout |Ex:http://mokiki-service/mock/test/payoutQueue |
| Collection Collect| Ex:http://mokiki-service/mock/test/collect|
| Collection Inquiry|Ex:http://mokiki-service/mock/test/collectiq |
|Virtual Account Credited| Ex:http://mokiki-service/mock/test/collectvar;<br><font color = red>Customers who do not integrate via API should default to passing "http:&#47;&#47;localhost:8080"</font>|
| Finance Notification| Ex:http://mokiki-service/mock/test/fn|
|Approval Result|Ex:http://mokiki-service/mock/test/ar |