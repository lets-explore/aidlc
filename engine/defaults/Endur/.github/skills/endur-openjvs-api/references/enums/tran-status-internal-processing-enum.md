# TRAN_STATUS_INTERNAL_PROCESSING_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum TRAN_STATUS_INTERNAL_PROCESSING_ENUM extends java.lang.Enum< TRAN_STATUS_INTERNAL_PROCESSING_ENUM >`

No class-level description documented.

## Constants

- `TSIP_AGM_DEAL_UPDATE`
- `TSIP_COMM_DEAL_SPLIT`
- `TSIP_COMM_INV_DEAL_TOUCH`
- `TSIP_COMM_INV_LEDGER_ROLLUP`
- `TSIP_COMM_INV_LEDGER_UNROLL`
- `TSIP_COMM_INV_LEDGER_UPDATE`
- `TSIP_CREDIT_DERIV_FIX_FINAL_PRICE`
- `TSIP_DATA_SERIES_DEAL_UPDATE`
- `TSIP_DELETE_TRANSPORT_AGREEMENT_DATA`
- `TSIP_EXERCISE_OPTION`
- `TSIP_INCR_SAVE_LC_AGREEMENT`
- `TSIP_INCR_SAVE_NOM_ALLOCATION`
- `TSIP_INCR_SAVE_NOM_ALTER`
- `TSIP_INCR_SAVE_NOM_CREATE`
- `TSIP_INCR_SAVE_NOM_DELETE`
- `TSIP_INCR_SAVE_NOM_HOURLY`
- `TSIP_INCR_SAVE_NOM_PROCESS_MULTIPLE`
- `TSIP_INCR_SAVE_NOM_SPLIT`
- `TSIP_INCR_SAVE_PROD_VOLUME_MGMT`
- `TSIP_LOANDEP_ROLLOVER`
- `TSIP_PRE_PROCESS_CHECK`
- `TSIP_PROCESS_FIXINGS`
- `TSIP_PROCESS_UNFIXINGS`
- `TSIP_PWR_ADJUST_SCHEDULING`
- `TSIP_PWR_BAV_ADJUSTMENT`
- `TSIP_PWR_IMPORT_SCHEDULING`
- `TSIP_PWR_RECONCILIATION_ADJUSTMENT`
- `TSIP_PWR_REPLACE_SCHEDULE`
- `TSIP_PWR_SAVE_TSD_FOR_TRANSACTION`
- `TSIP_PWR_SCHED_ADJ_FROM_ETAG`
- `TSIP_PWR_SCHED_REDUCTION_ADJUST`
- `TSIP_PWR_SCHEDULING_ADJUSTMENT`
- `TSIP_REEVALUATE_TRADES`
- `TSIP_REEVALUATE_TRADES_FOR_MARKET_DATA`
- `TSIP_SAVE_AGREEMENT`
- `TSIP_SAVE_DEAL_COMMENTS`
- `TSIP_SAVE_DEALER_QUOTE`
- `TSIP_SAVE_FX_FORWARD_DELIVERIES`
- `TSIP_SAVE_INVENTORY`
- `TSIP_SAVE_MARGIN_DATA`
- `TSIP_SAVE_SETTLE_INSTR`
- `TSIP_SAVE_SWAP_DATA_REPOSITORY`
- `TSIP_SAVE_TRAN_BROKER`
- `TSIP_SAVE_TRAN_BROKER_TABLE`
- `TSIP_SAVE_TRAN_CLEARING_BROKER`
- `TSIP_SAVE_TRAN_INCR_INTERNAL`
- `TSIP_SAVE_TRAN_INCREMENTAL`
- `TSIP_SAVE_TRAN_INFO`
- `TSIP_SAVE_TRAN_PARTY`
- `TSIP_SAVE_TRAN_REF_DATA`
- `TSIP_SAVE_TRANSPORT_AGREEMENT_DATA`
- `TSIP_SAVE_TRANSPORT_AGREEMENT_DATA_MASTER_TA`
- `TSIP_SECURITY_PYMT_UPDATE`
- `TSIP_TRANSACTION_BREAKDOWN`
- `TSIP_UNMATURE_DEAL`

## Constructors

None documented.

## Methods

### `values`

```java
public static TRAN_STATUS_INTERNAL_PROCESSING_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (TRAN_STATUS_INTERNAL_PROCESSING_ENUM c : TRAN_STATUS_INTERNAL_PROCESSING_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static TRAN_STATUS_INTERNAL_PROCESSING_ENUM valueOf(java.lang.String name)
```

Returns the enum constant of this type with the specified name. The string must match exactly an identifier used to declare an enum constant in this type. (Extraneous whitespace characters are not permitted.)

**Parameters**
- name - the name of the enum constant to be returned.

**Returns:** the enum constant with the specified name

**Throws**
- java.lang.IllegalArgumentException - if this enum type has no constant with the specified name
- java.lang.NullPointerException - if the argument is null

### `toInt`

```java
public final int toInt()
```

No description documented.

### `jvsValue`

```java
@Deprecated public final int jvsValue()
```

Deprecated.

### `fromInt`

```java
public static TRAN_STATUS_INTERNAL_PROCESSING_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (TRAN_STATUS_INTERNAL_PROCESSING_ENUM c : TRAN_STATUS_INTERNAL_PROCESSING_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `TRAN_STATUS_INTERNAL_PROCESSING_ENUM.html`, `TRAN_STATUS_INTERNAL_PROCESSING_ENUM_1.html`
