# CallNoticeInputRec

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class CallNoticeInputRec extends OIntPtr implements java.lang.AutoCloseable`

This class contains the methods to create cash movements

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static CallNoticeInputRec wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `dispose`

```java
public void dispose()
```

Dispose method, releases underlying C resources

### `close`

```java
public void close()
```

The Default method for cleaning up any resources owned by the object

**Specified by:** close in interface java.lang.AutoCloseable

### `setField`

```java
public void setField( CNCM_FIELDS_ENUM field, int value) throws OException
```

This method will set the call notice cash movement value based on the enum type PREREQUISITES: no ASSOCIATED_GUI_PROCESS: no MINIMUM_SYSTEM_VERSION: V90R1 SECURITY: no SPECIFIC_CONTEXT: no

**Parameters**
- field -
- value -

**Throws**
- OException

**AvsFunction:** CNCM_set_field_int

**Example:** package jvs.scripts; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class callNoticeSampleCash implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran_ptr; int retval = 0; int iSet; int needed = 0; double dSet; String sSet; CallNoticeInputRec cnir; Table inTable; tran_ptr = Transaction.retrieve(33670); cnir = CallNoticeInputRec.create(); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_TOTAL, 3443.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_INT_SETTLE_ID, 20002); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_EXT_SETTLE_ID, 20061); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_TRANSACTION_DATE, "2/7/07"); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_STATUS, TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt()); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_ASSET_TYPE, ASSET_TYPE_ENUM.ASSET_TYPE_TRADING.toInt()); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_TRAN_TYPE, TRAN_TYPE_ENUM.TRAN_TYPE_TRADING.toInt()); if (needed == 1) { cnir.setField(CNCM_FIELDS_ENUM.CNCMF_ACCOUNT_ID, 20079); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_INT_BUNIT, 20033); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_INT_PFOLIO, 20001); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_CURRENCY_ID, 0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_UNIT, 0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_NOTICE_DATE, "2/7/07"); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_BALANCE, 0.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_OPENING_BAL, 0.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_NOTICE_DATE_BAL, 0.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_FORWARD_BAL, 0.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_FORWARD_DATE, "2/5/07"); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_OPENING_DATE, "2/5/07"); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_RATE_ID, 20003); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_INS_NUM, 29006); } retval = CallNotice.createCashMovement(tran_ptr, cnir); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_ACCT_SETTLE); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_ACCT_SETTLE_NAME); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_SETTLE_ACCOUNT); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_ACCOUNT_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_ACCOUNT_TYPE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INT_BUNIT); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INT_LEGAL); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INT_PFOLIO); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_TRADER_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_CURRENCY_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_UNIT); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_EXT_BUNIT); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_EXT_LEGAL); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_NOTICE_DATE); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_TOTAL); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_BALANCE); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_OPENING_BAL); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_NOTICE_DATE_BAL); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_FORWARD_BAL); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_FORWARD_DATE); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_OPENING_DATE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_RATE_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INS_NUM); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_ASSET_TYPE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_TRAN_TYPE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INT_SETTLE_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_EXT_SETTLE_ID); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_TRANSACTION_DATE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_STATUS); if (retval == 0) iSet = 0; CallNoticeInputRec.destroy(cnir); } }

### `setField`

```java
public void setField( CNCM_FIELDS_ENUM field, double value) throws OException
```

This method will set the call notice cash movement value based on the enum type PREREQUISITES: no ASSOCIATED_GUI_PROCESS: no MINIMUM_SYSTEM_VERSION: V90R1 SECURITY: no SPECIFIC_CONTEXT: no

**Parameters**
- field -
- value -

**Throws**
- OException

**AvsFunction:** CNCM_set_field_double

**Example:** package jvs.scripts; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class callNoticeSampleCash implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran_ptr; int retval = 0; int iSet; int needed = 0; double dSet; String sSet; CallNoticeInputRec cnir; Table inTable; tran_ptr = Transaction.retrieve(33670); cnir = CallNoticeInputRec.create(); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_TOTAL, 3443.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_INT_SETTLE_ID, 20002); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_EXT_SETTLE_ID, 20061); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_TRANSACTION_DATE, "2/7/07"); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_STATUS, TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt()); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_ASSET_TYPE, ASSET_TYPE_ENUM.ASSET_TYPE_TRADING.toInt()); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_TRAN_TYPE, TRAN_TYPE_ENUM.TRAN_TYPE_TRADING.toInt()); if (needed == 1) { cnir.setField(CNCM_FIELDS_ENUM.CNCMF_ACCOUNT_ID, 20079); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_INT_BUNIT, 20033); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_INT_PFOLIO, 20001); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_CURRENCY_ID, 0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_UNIT, 0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_NOTICE_DATE, "2/7/07"); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_BALANCE, 0.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_OPENING_BAL, 0.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_NOTICE_DATE_BAL, 0.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_FORWARD_BAL, 0.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_FORWARD_DATE, "2/5/07"); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_OPENING_DATE, "2/5/07"); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_RATE_ID, 20003); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_INS_NUM, 29006); } retval = CallNotice.createCashMovement(tran_ptr, cnir); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_ACCT_SETTLE); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_ACCT_SETTLE_NAME); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_SETTLE_ACCOUNT); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_ACCOUNT_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_ACCOUNT_TYPE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INT_BUNIT); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INT_LEGAL); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INT_PFOLIO); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_TRADER_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_CURRENCY_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_UNIT); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_EXT_BUNIT); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_EXT_LEGAL); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_NOTICE_DATE); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_TOTAL); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_BALANCE); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_OPENING_BAL); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_NOTICE_DATE_BAL); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_FORWARD_BAL); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_FORWARD_DATE); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_OPENING_DATE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_RATE_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INS_NUM); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_ASSET_TYPE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_TRAN_TYPE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INT_SETTLE_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_EXT_SETTLE_ID); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_TRANSACTION_DATE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_STATUS); if (retval == 0) iSet = 0; CallNoticeInputRec.destroy(cnir); } }

### `setField`

```java
public void setField( CNCM_FIELDS_ENUM field, java.lang.String value) throws OException
```

This method will set the call notice cash movement value based on the enum type PREREQUISITES: no ASSOCIATED_GUI_PROCESS: no MINIMUM_SYSTEM_VERSION: V90R1 SECURITY: no SPECIFIC_CONTEXT: no

**Parameters**
- field -
- value -

**Throws**
- OException

**AvsFunction:** CNCM_set_field_string

**Example:** package jvs.scripts; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class callNoticeSampleCash implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran_ptr; int retval = 0; int iSet; int needed = 0; double dSet; String sSet; CallNoticeInputRec cnir; Table inTable; tran_ptr = Transaction.retrieve(33670); cnir = CallNoticeInputRec.create(); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_TOTAL, 3443.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_INT_SETTLE_ID, 20002); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_EXT_SETTLE_ID, 20061); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_TRANSACTION_DATE, "2/7/07"); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_STATUS, TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt()); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_ASSET_TYPE, ASSET_TYPE_ENUM.ASSET_TYPE_TRADING.toInt()); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_TRAN_TYPE, TRAN_TYPE_ENUM.TRAN_TYPE_TRADING.toInt()); if (needed == 1) { cnir.setField(CNCM_FIELDS_ENUM.CNCMF_ACCOUNT_ID, 20079); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_INT_BUNIT, 20033); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_INT_PFOLIO, 20001); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_CURRENCY_ID, 0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_UNIT, 0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_NOTICE_DATE, "2/7/07"); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_BALANCE, 0.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_OPENING_BAL, 0.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_NOTICE_DATE_BAL, 0.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_FORWARD_BAL, 0.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_FORWARD_DATE, "2/5/07"); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_OPENING_DATE, "2/5/07"); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_RATE_ID, 20003); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_INS_NUM, 29006); } retval = CallNotice.createCashMovement(tran_ptr, cnir); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_ACCT_SETTLE); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_ACCT_SETTLE_NAME); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_SETTLE_ACCOUNT); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_ACCOUNT_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_ACCOUNT_TYPE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INT_BUNIT); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INT_LEGAL); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INT_PFOLIO); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_TRADER_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_CURRENCY_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_UNIT); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_EXT_BUNIT); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_EXT_LEGAL); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_NOTICE_DATE); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_TOTAL); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_BALANCE); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_OPENING_BAL); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_NOTICE_DATE_BAL); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_FORWARD_BAL); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_FORWARD_DATE); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_OPENING_DATE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_RATE_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INS_NUM); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_ASSET_TYPE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_TRAN_TYPE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INT_SETTLE_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_EXT_SETTLE_ID); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_TRANSACTION_DATE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_STATUS); if (retval == 0) iSet = 0; CallNoticeInputRec.destroy(cnir); } }

### `getFieldInt`

```java
public int getFieldInt( CNCM_FIELDS_ENUM field) throws OException
```

This method will get the call notice cash movement value based on the enum type PREREQUISITES: no ASSOCIATED_GUI_PROCESS: no MINIMUM_SYSTEM_VERSION: V90R1 SECURITY: no SPECIFIC_CONTEXT: no

**Parameters**
- field -

**Returns:** on success OLF_RETURN_SUCCEED

**Throws**
- OException

**AvsFunction:** CNCM_get_field_int

**Example:** package jvs.scripts; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class callNoticeSampleCash implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran_ptr; int retval = 0; int iSet; int needed = 0; double dSet; String sSet; CallNoticeInputRec cnir; Table inTable; tran_ptr = Transaction.retrieve(33670); cnir = CallNoticeInputRec.create(); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_TOTAL, 3443.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_INT_SETTLE_ID, 20002); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_EXT_SETTLE_ID, 20061); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_TRANSACTION_DATE, "2/7/07"); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_STATUS, TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt()); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_ASSET_TYPE, ASSET_TYPE_ENUM.ASSET_TYPE_TRADING.toInt()); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_TRAN_TYPE, TRAN_TYPE_ENUM.TRAN_TYPE_TRADING.toInt()); if (needed == 1) { cnir.setField(CNCM_FIELDS_ENUM.CNCMF_ACCOUNT_ID, 20079); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_INT_BUNIT, 20033); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_INT_PFOLIO, 20001); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_CURRENCY_ID, 0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_UNIT, 0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_NOTICE_DATE, "2/7/07"); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_BALANCE, 0.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_OPENING_BAL, 0.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_NOTICE_DATE_BAL, 0.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_FORWARD_BAL, 0.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_FORWARD_DATE, "2/5/07"); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_OPENING_DATE, "2/5/07"); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_RATE_ID, 20003); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_INS_NUM, 29006); } retval = CallNotice.createCashMovement(tran_ptr, cnir); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_ACCT_SETTLE); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_ACCT_SETTLE_NAME); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_SETTLE_ACCOUNT); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_ACCOUNT_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_ACCOUNT_TYPE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INT_BUNIT); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INT_LEGAL); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INT_PFOLIO); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_TRADER_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_CURRENCY_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_UNIT); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_EXT_BUNIT); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_EXT_LEGAL); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_NOTICE_DATE); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_TOTAL); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_BALANCE); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_OPENING_BAL); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_NOTICE_DATE_BAL); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_FORWARD_BAL); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_FORWARD_DATE); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_OPENING_DATE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_RATE_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INS_NUM); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_ASSET_TYPE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_TRAN_TYPE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INT_SETTLE_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_EXT_SETTLE_ID); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_TRANSACTION_DATE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_STATUS); if (retval == 0) iSet = 0; CallNoticeInputRec.destroy(cnir); } }

### `getFieldDouble`

```java
public double getFieldDouble( CNCM_FIELDS_ENUM field) throws OException
```

This method will get the call notice cash movement value based on the enum type PREREQUISITES: no ASSOCIATED_GUI_PROCESS: no MINIMUM_SYSTEM_VERSION: V90R1 SECURITY: no SPECIFIC_CONTEXT: no

**Parameters**
- field -

**Returns:** on success OLF_RETURN_SUCCEED

**Throws**
- OException

**AvsFunction:** CNCM_get_field_double

**Example:** package jvs.scripts; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class callNoticeSampleCash implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran_ptr; int retval = 0; int iSet; int needed = 0; double dSet; String sSet; CallNoticeInputRec cnir; Table inTable; tran_ptr = Transaction.retrieve(33670); cnir = CallNoticeInputRec.create(); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_TOTAL, 3443.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_INT_SETTLE_ID, 20002); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_EXT_SETTLE_ID, 20061); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_TRANSACTION_DATE, "2/7/07"); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_STATUS, TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt()); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_ASSET_TYPE, ASSET_TYPE_ENUM.ASSET_TYPE_TRADING.toInt()); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_TRAN_TYPE, TRAN_TYPE_ENUM.TRAN_TYPE_TRADING.toInt()); if (needed == 1) { cnir.setField(CNCM_FIELDS_ENUM.CNCMF_ACCOUNT_ID, 20079); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_INT_BUNIT, 20033); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_INT_PFOLIO, 20001); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_CURRENCY_ID, 0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_UNIT, 0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_NOTICE_DATE, "2/7/07"); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_BALANCE, 0.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_OPENING_BAL, 0.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_NOTICE_DATE_BAL, 0.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_FORWARD_BAL, 0.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_FORWARD_DATE, "2/5/07"); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_OPENING_DATE, "2/5/07"); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_RATE_ID, 20003); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_INS_NUM, 29006); } retval = CallNotice.createCashMovement(tran_ptr, cnir); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_ACCT_SETTLE); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_ACCT_SETTLE_NAME); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_SETTLE_ACCOUNT); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_ACCOUNT_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_ACCOUNT_TYPE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INT_BUNIT); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INT_LEGAL); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INT_PFOLIO); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_TRADER_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_CURRENCY_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_UNIT); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_EXT_BUNIT); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_EXT_LEGAL); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_NOTICE_DATE); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_TOTAL); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_BALANCE); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_OPENING_BAL); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_NOTICE_DATE_BAL); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_FORWARD_BAL); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_FORWARD_DATE); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_OPENING_DATE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_RATE_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INS_NUM); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_ASSET_TYPE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_TRAN_TYPE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INT_SETTLE_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_EXT_SETTLE_ID); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_TRANSACTION_DATE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_STATUS); if (retval == 0) iSet = 0; CallNoticeInputRec.destroy(cnir); } }

### `getFieldString`

```java
public java.lang.String getFieldString( CNCM_FIELDS_ENUM field) throws OException
```

This method will get the call notice cash movement value based on the enum type PREREQUISITES: no ASSOCIATED_GUI_PROCESS: no MINIMUM_SYSTEM_VERSION: V90R1 SECURITY: no SPECIFIC_CONTEXT: no

**Parameters**
- field -

**Returns:** on success OLF_RETURN_SUCCEED

**Throws**
- OException

**AvsFunction:** CNCM_get_field_string

**Example:** package jvs.scripts; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class callNoticeSampleCash implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran_ptr; int retval = 0; int iSet; int needed = 0; double dSet; String sSet; CallNoticeInputRec cnir; Table inTable; tran_ptr = Transaction.retrieve(33670); cnir = CallNoticeInputRec.create(); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_TOTAL, 3443.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_INT_SETTLE_ID, 20002); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_EXT_SETTLE_ID, 20061); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_TRANSACTION_DATE, "2/7/07"); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_STATUS, TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt()); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_ASSET_TYPE, ASSET_TYPE_ENUM.ASSET_TYPE_TRADING.toInt()); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_TRAN_TYPE, TRAN_TYPE_ENUM.TRAN_TYPE_TRADING.toInt()); if (needed == 1) { cnir.setField(CNCM_FIELDS_ENUM.CNCMF_ACCOUNT_ID, 20079); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_INT_BUNIT, 20033); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_INT_PFOLIO, 20001); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_CURRENCY_ID, 0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_UNIT, 0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_NOTICE_DATE, "2/7/07"); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_BALANCE, 0.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_OPENING_BAL, 0.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_NOTICE_DATE_BAL, 0.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_FORWARD_BAL, 0.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_FORWARD_DATE, "2/5/07"); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_OPENING_DATE, "2/5/07"); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_RATE_ID, 20003); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_INS_NUM, 29006); } retval = CallNotice.createCashMovement(tran_ptr, cnir); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_ACCT_SETTLE); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_ACCT_SETTLE_NAME); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_SETTLE_ACCOUNT); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_ACCOUNT_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_ACCOUNT_TYPE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INT_BUNIT); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INT_LEGAL); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INT_PFOLIO); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_TRADER_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_CURRENCY_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_UNIT); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_EXT_BUNIT); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_EXT_LEGAL); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_NOTICE_DATE); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_TOTAL); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_BALANCE); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_OPENING_BAL); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_NOTICE_DATE_BAL); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_FORWARD_BAL); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_FORWARD_DATE); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_OPENING_DATE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_RATE_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INS_NUM); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_ASSET_TYPE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_TRAN_TYPE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INT_SETTLE_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_EXT_SETTLE_ID); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_TRANSACTION_DATE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_STATUS); if (retval == 0) iSet = 0; CallNoticeInputRec.destroy(cnir); } }

### `create`

```java
public static CallNoticeInputRec create() throws OException
```

This method will create a new instance of the CallNoticeInputRec object PREREQUISITES: no ASSOCIATED_GUI_PROCESS: no MINIMUM_SYSTEM_VERSION: V90R1 SECURITY: no SPECIFIC_CONTEXT: no

**Returns:** on success OLF_RETURN_SUCCEED

**Throws**
- OException

**AvsFunction:** CNCM_new

**Example:** package jvs.scripts; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class callNoticeSampleCash implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran_ptr; int retval = 0; int iSet; int needed = 0; double dSet; String sSet; CallNoticeInputRec cnir; Table inTable; tran_ptr = Transaction.retrieve(33670); cnir = CallNoticeInputRec.create(); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_TOTAL, 3443.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_INT_SETTLE_ID, 20002); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_EXT_SETTLE_ID, 20061); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_TRANSACTION_DATE, "2/7/07"); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_STATUS, TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt()); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_ASSET_TYPE, ASSET_TYPE_ENUM.ASSET_TYPE_TRADING.toInt()); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_TRAN_TYPE, TRAN_TYPE_ENUM.TRAN_TYPE_TRADING.toInt()); if (needed == 1) { cnir.setField(CNCM_FIELDS_ENUM.CNCMF_ACCOUNT_ID, 20079); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_INT_BUNIT, 20033); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_INT_PFOLIO, 20001); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_CURRENCY_ID, 0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_UNIT, 0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_NOTICE_DATE, "2/7/07"); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_BALANCE, 0.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_OPENING_BAL, 0.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_NOTICE_DATE_BAL, 0.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_FORWARD_BAL, 0.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_FORWARD_DATE, "2/5/07"); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_OPENING_DATE, "2/5/07"); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_RATE_ID, 20003); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_INS_NUM, 29006); } retval = CallNotice.createCashMovement(tran_ptr, cnir); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_ACCT_SETTLE); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_ACCT_SETTLE_NAME); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_SETTLE_ACCOUNT); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_ACCOUNT_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_ACCOUNT_TYPE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INT_BUNIT); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INT_LEGAL); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INT_PFOLIO); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_TRADER_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_CURRENCY_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_UNIT); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_EXT_BUNIT); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_EXT_LEGAL); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_NOTICE_DATE); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_TOTAL); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_BALANCE); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_OPENING_BAL); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_NOTICE_DATE_BAL); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_FORWARD_BAL); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_FORWARD_DATE); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_OPENING_DATE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_RATE_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INS_NUM); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_ASSET_TYPE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_TRAN_TYPE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INT_SETTLE_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_EXT_SETTLE_ID); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_TRANSACTION_DATE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_STATUS); if (retval == 0) iSet = 0; CallNoticeInputRec.destroy(cnir); } }

### `destroy`

```java
public static void destroy( CallNoticeInputRec rec)
```

This method will destroy an instance of the CallNoticeInputRec object PREREQUISITES: no ASSOCIATED_GUI_PROCESS: no MINIMUM_SYSTEM_VERSION: V90R1 SECURITY: no SPECIFIC_CONTEXT: no

**Parameters**
- rec -

**AvsFunction:** CNCM_destroy

**Example:** package jvs.scripts; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class callNoticeSampleCash implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran_ptr; int retval = 0; int iSet; int needed = 0; double dSet; String sSet; CallNoticeInputRec cnir; Table inTable; tran_ptr = Transaction.retrieve(33670); cnir = CallNoticeInputRec.create(); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_TOTAL, 3443.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_INT_SETTLE_ID, 20002); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_EXT_SETTLE_ID, 20061); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_TRANSACTION_DATE, "2/7/07"); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_STATUS, TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt()); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_ASSET_TYPE, ASSET_TYPE_ENUM.ASSET_TYPE_TRADING.toInt()); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_TRAN_TYPE, TRAN_TYPE_ENUM.TRAN_TYPE_TRADING.toInt()); if (needed == 1) { cnir.setField(CNCM_FIELDS_ENUM.CNCMF_ACCOUNT_ID, 20079); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_INT_BUNIT, 20033); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_INT_PFOLIO, 20001); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_CURRENCY_ID, 0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_UNIT, 0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_NOTICE_DATE, "2/7/07"); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_BALANCE, 0.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_OPENING_BAL, 0.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_NOTICE_DATE_BAL, 0.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_FORWARD_BAL, 0.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_FORWARD_DATE, "2/5/07"); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_OPENING_DATE, "2/5/07"); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_RATE_ID, 20003); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_INS_NUM, 29006); } retval = CallNotice.createCashMovement(tran_ptr, cnir); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_ACCT_SETTLE); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_ACCT_SETTLE_NAME); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_SETTLE_ACCOUNT); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_ACCOUNT_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_ACCOUNT_TYPE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INT_BUNIT); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INT_LEGAL); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INT_PFOLIO); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_TRADER_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_CURRENCY_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_UNIT); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_EXT_BUNIT); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_EXT_LEGAL); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_NOTICE_DATE); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_TOTAL); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_BALANCE); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_OPENING_BAL); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_NOTICE_DATE_BAL); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_FORWARD_BAL); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_FORWARD_DATE); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_OPENING_DATE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_RATE_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INS_NUM); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_ASSET_TYPE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_TRAN_TYPE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INT_SETTLE_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_EXT_SETTLE_ID); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_TRANSACTION_DATE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_STATUS); if (retval == 0) iSet = 0; CallNoticeInputRec.destroy(cnir); } }

## Source examples

```java
package jvs.scripts; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class callNoticeSampleCash implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran_ptr; int retval = 0; int iSet; int needed = 0; double dSet; String sSet; CallNoticeInputRec cnir; Table inTable; tran_ptr = Transaction.retrieve(33670); cnir = CallNoticeInputRec.create(); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_TOTAL, 3443.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_INT_SETTLE_ID, 20002); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_EXT_SETTLE_ID, 20061); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_TRANSACTION_DATE, "2/7/07"); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_STATUS, TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt()); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_ASSET_TYPE, ASSET_TYPE_ENUM.ASSET_TYPE_TRADING.toInt()); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_TRAN_TYPE, TRAN_TYPE_ENUM.TRAN_TYPE_TRADING.toInt()); if (needed == 1) { cnir.setField(CNCM_FIELDS_ENUM.CNCMF_ACCOUNT_ID, 20079); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_INT_BUNIT, 20033); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_INT_PFOLIO, 20001); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_CURRENCY_ID, 0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_UNIT, 0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_NOTICE_DATE, "2/7/07"); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_BALANCE, 0.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_OPENING_BAL, 0.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_NOTICE_DATE_BAL, 0.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_FORWARD_BAL, 0.0); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_FORWARD_DATE, "2/5/07"); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_OPENING_DATE, "2/5/07"); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_RATE_ID, 20003); cnir.setField(CNCM_FIELDS_ENUM.CNCMF_INS_NUM, 29006); } retval = CallNotice.createCashMovement(tran_ptr, cnir); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_ACCT_SETTLE); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_ACCT_SETTLE_NAME); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_SETTLE_ACCOUNT); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_ACCOUNT_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_ACCOUNT_TYPE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INT_BUNIT); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INT_LEGAL); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INT_PFOLIO); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_TRADER_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_CURRENCY_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_UNIT); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_EXT_BUNIT); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_EXT_LEGAL); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_NOTICE_DATE); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_TOTAL); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_BALANCE); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_OPENING_BAL); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_NOTICE_DATE_BAL); dSet = cnir.getFieldDouble(CNCM_FIELDS_ENUM.CNCMF_FORWARD_BAL); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_FORWARD_DATE); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_OPENING_DATE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_RATE_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INS_NUM); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_ASSET_TYPE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_TRAN_TYPE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_INT_SETTLE_ID); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_EXT_SETTLE_ID); sSet = cnir.getFieldString(CNCM_FIELDS_ENUM.CNCMF_TRANSACTION_DATE); iSet = cnir.getFieldInt(CNCM_FIELDS_ENUM.CNCMF_STATUS); if (retval == 0) iSet = 0; CallNoticeInputRec.destroy(cnir); } }
```

## Provenance

Embedded pages: `CallNoticeInputRec.html`, `CallNoticeInputRec_1.html`
