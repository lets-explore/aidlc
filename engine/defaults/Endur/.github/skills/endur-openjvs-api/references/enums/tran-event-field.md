# TRAN_EVENT_FIELD

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum TRAN_EVENT_FIELD extends java.lang.Enum< TRAN_EVENT_FIELD >`

No class-level description documented.

## Constants

- `EVENT_CCY`
- `EVENT_DOCUMENT_ID`
- `EVENT_ENDING_ACCOUNT`
- `EVENT_EVENT_DATE`
- `EVENT_EVENT_NUM`
- `EVENT_EVENT_TYPE`
- `EVENT_EXTERNAL_CONF`
- `EVENT_EXTERNAL_CONTACT`
- `EVENT_INS_NUM`
- `EVENT_INS_PARA_SEQ_NUM`
- `EVENT_INS_SEQ_NUM`
- `EVENT_INTERNAL_CONF`
- `EVENT_INTERNAL_CONTACT`
- `EVENT_PARA_DATE`
- `EVENT_PARA_INS_NUM`
- `EVENT_PARA_POSITION`
- `EVENT_PARA_PRICE`
- `EVENT_PARA_TRAN_NUM`
- `EVENT_PYMT_TYPE`
- `EVENT_TRAN_NUM`
- `NUM_EVENT_FIELDS`

## Constructors

None documented.

## Methods

### `values`

```java
public static TRAN_EVENT_FIELD [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (TRAN_EVENT_FIELD c : TRAN_EVENT_FIELD.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static TRAN_EVENT_FIELD valueOf(java.lang.String name)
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
public static TRAN_EVENT_FIELD fromInt(int id)
```

No description documented.

## Source examples

```java
for (TRAN_EVENT_FIELD c : TRAN_EVENT_FIELD.values()) System.out.println(c);
```

## Provenance

Embedded pages: `TRAN_EVENT_FIELD.html`, `TRAN_EVENT_FIELD_1.html`
