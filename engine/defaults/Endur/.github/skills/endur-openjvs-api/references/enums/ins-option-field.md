# INS_OPTION_FIELD

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum INS_OPTION_FIELD extends java.lang.Enum< INS_OPTION_FIELD >`

No class-level description documented.

## Constants

- `NUM_OPTION_FIELDS`
- `OPTION_AUX_VOL`
- `OPTION_BEG_EXERCISE_DATE`
- `OPTION_BUY_SELL`
- `OPTION_CAPLET_PRICER`
- `OPTION_COV`
- `OPTION_DELIVERY_DATE`
- `OPTION_END_EXERCISE_DATE`
- `OPTION_EXERCISE_STATUS`
- `OPTION_EXPIRY_CUT`
- `OPTION_FX_VOL`
- `OPTION_LEN`
- `OPTION_PROJ_VOL`
- `OPTION_PUT_CALL`
- `OPTION_PV`
- `OPTION_SEC_STRIKE`
- `OPTION_SECSTRIKE_STATUS`
- `OPTION_STRIKE`
- `OPTION_STRIKE_STATUS`

## Constructors

None documented.

## Methods

### `values`

```java
public static INS_OPTION_FIELD [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (INS_OPTION_FIELD c : INS_OPTION_FIELD.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static INS_OPTION_FIELD valueOf(java.lang.String name)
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
public static INS_OPTION_FIELD fromInt(int id)
```

No description documented.

## Source examples

```java
for (INS_OPTION_FIELD c : INS_OPTION_FIELD.values()) System.out.println(c);
```

## Provenance

Embedded pages: `INS_OPTION_FIELD.html`, `INS_OPTION_FIELD_1.html`
