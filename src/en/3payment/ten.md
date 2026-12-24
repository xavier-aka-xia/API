# Payroll
 ### Select Payroll in the left menu area, you can see the information of each initiated payroll in the right menu area.


|Control No|Trans Date|Phone|Account No	|Amount|
|------- |------- |------- |------- |----|
|VAT Amount|Merchant|Withdraw Time|Status|Action|

![3.10-1](/3.10-1.png)
- #### You can use the query function to search for the corresponding payroll transaction information, click on each record Detail button to view the transaction details.
![3.10-2](/3.10-2.png)
- #### You can initiate a single payroll transaction by clicking the CREATE button.
![3.10-3](/3.10-3.png)

| <div style="width:60px">error code</div>|System Info|Reason for error|solution|
| ------- |:------- |:------- |:------- |
|-1008|Control number is already exists|Duplicate Control number|Change Control number|
|-1016|Insufficient balance|Insufficient balance|recharge|
|-1022|Invalid Account number|Invalid Account number|Please check the payee account number|
|-1023|General System Error|Technical issues|Please re-upload the transaction with a Control number and a newly acquired template|
|-1024|Same accountNo and amout can't be sent within 3 minutes|The Gcash system is unable to process consecutive transactions from the same account within three minutes of each other|Try again in five minutes.|
|-1025|Remote server can't be reached，please try again|Usually a network problem|Please re-upload the transaction with a Control number and a newly acquired template|
|-1027|Wallet balance limit exceeded|According to GCash's transaction policy, wallet limits are set by different levels of authentication|The recipient's account has reached its limit. Please try another payment channel.|
|-1028|Transaction limits exceeded|According to GCash's transaction policy, wallet limits are set by different levels of authentication|The recipient's account has reached its limit. Please try another payment channel.|
|-9999|Connection Error|General system problems or Internet problems|Please re-upload the transaction with a Control number and a newly acquired template|
