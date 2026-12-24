# 回调
### 请在对应功能填写回调地址
![callback1](/callback1.png)
|名称|内容|
|---|---|
|Content Type|text/plain|
| Payout Inquiry| Ex:http://mokiki-service/mock/test/inquiry|
| Payout Payout|Ex:http://mokiki-service/mock/test/payout|
|Payout Queue Payout |Ex:http://mokiki-service/mock/test/payoutQueue |
| Collection Collect| Ex:http://mokiki-service/mock/test/collect|
| Collection Inquiry|Ex:http://mokiki-service/mock/test/collectiq |
|Virtual Account Credited| Ex:http://mokiki-service/mock/test/collectvar;<br><font color = red>不通过 API 集成的客户应默认传"http:&#47;&#47;localhost:8080"</font>|
| Finance Notification| Ex:http://mokiki-service/mock/test/fn|
|Approval Result|Ex:http://mokiki-service/mock/test/ar |