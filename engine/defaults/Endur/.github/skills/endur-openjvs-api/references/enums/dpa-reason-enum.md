# DPA_REASON_ENUM

**Package:** `com.olf.openjvs.enums.paymentauth`  
**Kind:** enum  
**Declaration:** `public enum DPA_REASON_ENUM extends java.lang.Enum< DPA_REASON_ENUM >`

No class-level description documented.

## Constants

- `DPA_REASON_AUTH_NOT_REQUIRED`
- `DPA_REASON_AUTHORIZATION_EXPIRED`
- `DPA_REASON_AUTHORIZED`
- `DPA_REASON_AUTO_AUTHORIZED`
- `DPA_REASON_AUTO_REJECTED`
- `DPA_REASON_AWAITING_AUTHORIZATION`
- `DPA_REASON_CONFIGURATION_ERROR`
- `DPA_REASON_INCORRECT_ACCOUNT`
- `DPA_REASON_INCORRECT_AMOUNT`
- `DPA_REASON_INCORRECT_CURRENCY`
- `DPA_REASON_INCORRECT_DOCUMENT`
- `DPA_REASON_INCORRECT_PAYEE`
- `DPA_REASON_INCORRECT_REF_DATA`
- `DPA_REASON_INCORRECT_TRANSACTION`
- `DPA_REASON_LAST_ENUM`
- `DPA_REASON_LICENSE_FAILURE`
- `DPA_REASON_MISSING_DOCUMENT_NUMBER`
- `DPA_REASON_NOT_AUTHORIZED`
- `DPA_REASON_RULE_CCY_CONVERSION_FAILED`
- `DPA_REASON_RULE_FILTER_PLUGIN_FAILED`
- `DPA_REASON_RULE_INTERNAL_ERROR`
- `DPA_REASON_RULE_NONE_ACTIVE`
- `DPA_REASON_RULE_NONE_MATCHING`
- `DPA_REASON_TPM_INTERNAL_ERROR`
- `DPA_REASON_TPM_NO_SERVICE`
- `DPA_REASON_TPM_PRE_PROCESS_FAILED`
- `DPA_REASON_TPM_WORKFLOW_ABORTED`
- `DPA_REASON_UNABLE_TO_RETRIEVE_DOCUMENT`
- `DPA_REASON_UNKNOWN`
- `DPA_REASON_USER_DEFINED_01`
- `DPA_REASON_USER_DEFINED_02`
- `DPA_REASON_USER_DEFINED_03`
- `DPA_REASON_USER_DEFINED_04`
- `DPA_REASON_USER_DEFINED_05`
- `DPA_REASON_USER_DEFINED_06`
- `DPA_REASON_USER_DEFINED_07`
- `DPA_REASON_USER_DEFINED_08`
- `DPA_REASON_USER_DEFINED_09`
- `DPA_REASON_USER_DEFINED_10`

## Constructors

None documented.

## Methods

### `values`

```java
public static DPA_REASON_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (DPA_REASON_ENUM c : DPA_REASON_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static DPA_REASON_ENUM valueOf(java.lang.String name)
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
public final int jvsValue()
```

No description documented.

### `fromInt`

```java
public static DPA_REASON_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (DPA_REASON_ENUM c : DPA_REASON_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `DPA_REASON_ENUM.html`, `DPA_REASON_ENUM_1.html`
