# CHANGE_FLAG

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum CHANGE_FLAG extends java.lang.Enum< CHANGE_FLAG >`

No class-level description documented.

## Constants

- `CHANGE_FLAG_CFC_CFLOW`
- `CHANGE_FLAG_CFC_DATE`
- `CHANGE_FLAG_CFC_LEN`
- `CHANGE_FLAG_CFC_TYPE`
- `CHANGE_FLAG_DAILY_CONTRACT_VOLUME`
- `CHANGE_FLAG_NOTNL_UNBALANCE`
- `CHANGE_FLAG_ODC_DELIVERY_DATE`
- `CHANGE_FLAG_ODC_END_DATE`
- `CHANGE_FLAG_ODC_EXERCISE_DATE_LIST`
- `CHANGE_FLAG_ODC_EXERCISE_TIME`
- `CHANGE_FLAG_ODC_SECSTRIKE`
- `CHANGE_FLAG_ODC_START_DATE`
- `CHANGE_FLAG_ODC_STRIKE`
- `CHANGE_FLAG_PDC_ACCT_DATE`
- `CHANGE_FLAG_PDC_CFLOW_TYPE`
- `CHANGE_FLAG_PDC_END_DATE`
- `CHANGE_FLAG_PDC_NOTNL`
- `CHANGE_FLAG_PDC_PYMT`
- `CHANGE_FLAG_PDC_PYMT_DATE`
- `CHANGE_FLAG_PDC_RATE`
- `CHANGE_FLAG_PDC_SPD`
- `CHANGE_FLAG_PDC_START_DATE`
- `CHANGE_FLAG_PYMT_FORMULA`
- `CHANGE_FLAG_RDC_ACCRUAL_END`
- `CHANGE_FLAG_RDC_LEN`
- `CHANGE_FLAG_RDC_NOTNL`
- `CHANGE_FLAG_RDC_RESET_DATE`
- `CHANGE_FLAG_RDC_RFIE_DATE`
- `CHANGE_FLAG_RDC_RFIS_DATE`
- `CHANGE_FLAG_RDC_SPD`
- `CHANGE_FLAG_WRAPPER_FORMULA`

## Constructors

None documented.

## Methods

### `values`

```java
public static CHANGE_FLAG [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (CHANGE_FLAG c : CHANGE_FLAG.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static CHANGE_FLAG valueOf(java.lang.String name)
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
public static CHANGE_FLAG fromInt(int id)
```

No description documented.

## Source examples

```java
for (CHANGE_FLAG c : CHANGE_FLAG.values()) System.out.println(c);
```

## Provenance

Embedded pages: `CHANGE_FLAG.html`, `CHANGE_FLAG_1.html`
